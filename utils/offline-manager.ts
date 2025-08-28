// Offline state management and queue handling

import { toast } from 'sonner';
import { OfflineState } from '@/types/error-types';

export class OfflineManager {
  private static instance: OfflineManager;
  private state: OfflineState = {
    isOnline: true,
    queuedActions: []
  };
  private listeners: Array<(state: OfflineState) => void> = [];
  private readonly STORAGE_KEY = 'offline_queue';
  private readonly MAX_QUEUE_SIZE = 50;

  static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager();
    }
    return OfflineManager.instance;
  }

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeEventListeners();
      this.loadQueueFromStorage();
      this.state.isOnline = navigator.onLine;
    }
  }

  /**
   * Initialize online/offline event listeners
   */
  private initializeEventListeners(): void {
    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);
    
    // Also listen for network status changes via fetch failures
    window.addEventListener('unhandledrejection', (event) => {
      if (event.reason?.name === 'TypeError' && event.reason?.message?.includes('fetch')) {
        this.checkNetworkStatus();
      }
    });
  }

  /**
   * Handle online event
   */
  private handleOnline = () => {
    const wasOffline = !this.state.isOnline;
    this.state.isOnline = true;
    
    if (wasOffline) {
      toast.success('You\'re back online! Syncing pending actions...', {
        duration: 3000
      });
      
      this.processQueuedActions();
    }
    
    this.notifyListeners();
  };

  /**
   * Handle offline event
   */
  private handleOffline = () => {
    this.state.isOnline = false;
    this.state.lastOnline = new Date();
    
    toast.warning('You\'re currently offline. Some features may be unavailable.', {
      duration: 5000,
      description: 'Your actions will be saved and synced when you reconnect.'
    });
    
    this.notifyListeners();
  };

  /**
   * Check network status by making a lightweight request
   */
  private async checkNetworkStatus(): Promise<boolean> {
    try {
      // Try to fetch a small resource with no-cache
      const response = await fetch('/favicon.ico', {
        method: 'HEAD',
        cache: 'no-cache',
        signal: AbortSignal.timeout(5000)
      });
      
      const isOnline = response.ok;
      
      if (this.state.isOnline !== isOnline) {
        if (isOnline) {
          this.handleOnline();
        } else {
          this.handleOffline();
        }
      }
      
      return isOnline;
    } catch (error) {
      if (this.state.isOnline) {
        this.handleOffline();
      }
      return false;
    }
  }

  /**
   * Queue an action for later execution when online
   */
  queueAction(action: string, data: any): void {
    const queuedAction = {
      id: `action_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      action,
      data,
      timestamp: new Date()
    };

    this.state.queuedActions.push(queuedAction);
    
    // Prevent queue from growing too large
    if (this.state.queuedActions.length > this.MAX_QUEUE_SIZE) {
      this.state.queuedActions = this.state.queuedActions.slice(-this.MAX_QUEUE_SIZE);
    }
    
    this.saveQueueToStorage();
    this.notifyListeners();
    
    toast.info('Action saved for when you\'re back online', {
      duration: 3000
    });
  }

  /**
   * Process all queued actions when coming back online
   */
  private async processQueuedActions(): Promise<void> {
    if (this.state.queuedActions.length === 0) return;

    const actions = [...this.state.queuedActions];
    this.state.queuedActions = [];
    this.saveQueueToStorage();

    let successCount = 0;
    let failureCount = 0;

    for (const queuedAction of actions) {
      try {
        await this.executeQueuedAction(queuedAction);
        successCount++;
      } catch (error) {
        failureCount++;
        console.error('Failed to execute queued action:', queuedAction, error);
        
        // Re-queue failed actions if they're still relevant (less than 1 hour old)
        const ageMinutes = (Date.now() - new Date(queuedAction.timestamp).getTime()) / (1000 * 60);
        if (ageMinutes < 60) {
          this.state.queuedActions.push(queuedAction);
        }
      }
    }

    if (successCount > 0) {
      toast.success(`Synced ${successCount} pending action${successCount === 1 ? '' : 's'}`, {
        duration: 3000
      });
    }

    if (failureCount > 0) {
      toast.warning(`${failureCount} action${failureCount === 1 ? '' : 's'} failed to sync`, {
        duration: 5000,
        description: 'Will retry next time you\'re online'
      });
    }

    this.saveQueueToStorage();
    this.notifyListeners();
  }

  /**
   * Execute a specific queued action
   */
  private async executeQueuedAction(queuedAction: any): Promise<void> {
    switch (queuedAction.action) {
      case 'unlock_article':
        await this.retryUnlockArticle(queuedAction.data);
        break;
      
      case 'save_search':
        this.retrySaveSearch(queuedAction.data);
        break;
      
      case 'log_error':
        await this.retryLogError(queuedAction.data);
        break;
      
      default:
        console.warn('Unknown queued action type:', queuedAction.action);
    }
  }

  /**
   * Retry article unlock operation
   */
  private async retryUnlockArticle(data: any): Promise<void> {
    const response = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to unlock article: ${response.status}`);
    }
  }

  /**
   * Retry save search operation
   */
  private retrySaveSearch(data: any): void {
    try {
      const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
      const updatedSearches = [data, ...recentSearches.slice(0, 9)];
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    } catch (error) {
      console.error('Failed to save search:', error);
    }
  }

  /**
   * Retry error logging operation
   */
  private async retryLogError(data: any): Promise<void> {
    const response = await fetch('/api/log-error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to log error: ${response.status}`);
    }
  }

  /**
   * Save queue to localStorage for persistence
   */
  private saveQueueToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state.queuedActions));
    } catch (error) {
      console.error('Failed to save offline queue:', error);
    }
  }

  /**
   * Load queue from localStorage
   */
  private loadQueueFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.state.queuedActions = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load offline queue:', error);
      this.state.queuedActions = [];
    }
  }

  /**
   * Subscribe to offline state changes
   */
  subscribe(listener: (state: OfflineState) => void): () => void {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all listeners of state changes
   */
  private notifyListeners(): void {
    this.listeners.forEach(listener => {
      try {
        listener({ ...this.state });
      } catch (error) {
        console.error('Error in offline state listener:', error);
      }
    });
  }

  /**
   * Get current offline state
   */
  getState(): OfflineState {
    return { ...this.state };
  }

  /**
   * Check if currently online
   */
  isOnline(): boolean {
    return this.state.isOnline;
  }

  /**
   * Get number of queued actions
   */
  getQueueSize(): number {
    return this.state.queuedActions.length;
  }

  /**
   * Clear all queued actions
   */
  clearQueue(): void {
    this.state.queuedActions = [];
    this.saveQueueToStorage();
    this.notifyListeners();
  }

  /**
   * Cleanup method
   */
  destroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleOnline);
      window.removeEventListener('offline', this.handleOffline);
    }
    this.listeners = [];
  }
}

export const offlineManager = OfflineManager.getInstance();