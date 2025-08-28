'use client';

import { toast } from 'sonner';

/**
 * Network connectivity detection and monitoring
 */
export class NetworkDetector {
  private static instance: NetworkDetector;
  private isOnline: boolean = true;
  private listeners: Array<(isOnline: boolean) => void> = [];
  private checkInterval: NodeJS.Timeout | null = null;
  private lastCheckTime: number = 0;
  private consecutiveFailures: number = 0;

  static getInstance(): NetworkDetector {
    if (!NetworkDetector.instance) {
      NetworkDetector.instance = new NetworkDetector();
    }
    return NetworkDetector.instance;
  }

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeDetection();
    }
  }

  /**
   * Initialize network detection
   */
  private initializeDetection(): void {
    // Set initial state
    this.isOnline = navigator.onLine;
    
    // Listen to browser events
    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);
    
    // Start periodic checks
    this.startPeriodicCheck();
    
    // Listen for fetch failures that might indicate connectivity issues
    this.interceptFetchFailures();
  }

  /**
   * Handle online event
   */
  private handleOnline = () => {
    if (!this.isOnline) {
      this.isOnline = true;
      this.consecutiveFailures = 0;
      this.notifyListeners();
      
      toast.success('Connection restored!', {
        duration: 3000,
        description: 'You\'re back online. Syncing pending actions...'
      });
    }
  };

  /**
   * Handle offline event
   */
  private handleOffline = () => {
    if (this.isOnline) {
      this.isOnline = false;
      this.notifyListeners();
      
      toast.warning('Connection lost', {
        duration: 5000,
        description: 'You\'re offline. Some features may be unavailable.'
      });
    }
  };

  /**
   * Intercept fetch failures to detect connectivity issues
   */
  private interceptFetchFailures(): void {
    // Override fetch to detect network issues
    const originalFetch = window.fetch;
    
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        
        // If fetch succeeds and we thought we were offline, update status
        if (!this.isOnline && response.ok) {
          this.consecutiveFailures = 0;
          if (this.shouldUpdateOnlineStatus()) {
            this.handleOnline();
          }
        }
        
        return response;
      } catch (error: any) {
        // Check if this looks like a network error
        if (this.isNetworkError(error)) {
          this.consecutiveFailures++;
          
          // If we have multiple consecutive failures, consider going offline
          if (this.consecutiveFailures >= 3 && this.isOnline) {
            this.handleOffline();
          }
        }
        
        throw error;
      }
    };
  }

  /**
   * Start periodic connectivity checks
   */
  private startPeriodicCheck(): void {
    this.checkInterval = setInterval(() => {
      this.performConnectivityCheck();
    }, 30000); // Check every 30 seconds
  }

  /**
   * Perform actual connectivity check
   */
  private async performConnectivityCheck(): Promise<void> {
    const now = Date.now();
    
    // Don't check too frequently
    if (now - this.lastCheckTime < 10000) return;
    
    this.lastCheckTime = now;
    
    try {
      const response = await fetch('/favicon.ico', {
        method: 'HEAD',
        cache: 'no-cache',
        signal: AbortSignal.timeout(5000)
      });
      
      const isActuallyOnline = response.ok;
      
      if (isActuallyOnline !== this.isOnline) {
        if (isActuallyOnline) {
          this.handleOnline();
        } else {
          this.handleOffline();
        }
      }
      
      this.consecutiveFailures = 0;
    } catch (error) {
      this.consecutiveFailures++;
      
      // Multiple failures suggest we're actually offline
      if (this.consecutiveFailures >= 3 && this.isOnline) {
        this.handleOffline();
      }
    }
  }

  /**
   * Check if error indicates network issues
   */
  private isNetworkError(error: any): boolean {
    if (!error) return false;
    
    const message = (error.message || '').toLowerCase();
    const name = (error.name || '').toLowerCase();
    
    return name.includes('typeerror') ||
           name.includes('networkerror') ||
           message.includes('fetch') ||
           message.includes('network') ||
           message.includes('connection') ||
           error.code === 'NETWORK_ERROR';
  }

  /**
   * Determine if we should update online status based on successful request
   */
  private shouldUpdateOnlineStatus(): boolean {
    // Only update if we have evidence we're actually online
    return navigator.onLine && this.consecutiveFailures < 2;
  }

  /**
   * Subscribe to network status changes
   */
  subscribe(listener: (isOnline: boolean) => void): () => void {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all listeners of status change
   */
  private notifyListeners(): void {
    this.listeners.forEach(listener => {
      try {
        listener(this.isOnline);
      } catch (error) {
        console.error('Error in network status listener:', error);
      }
    });
  }

  /**
   * Get current network status
   */
  getStatus(): {
    isOnline: boolean;
    consecutiveFailures: number;
    lastCheckTime: number;
  } {
    return {
      isOnline: this.isOnline,
      consecutiveFailures: this.consecutiveFailures,
      lastCheckTime: this.lastCheckTime
    };
  }

  /**
   * Manually trigger connectivity check
   */
  async checkConnectivity(): Promise<boolean> {
    await this.performConnectivityCheck();
    return this.isOnline;
  }

  /**
   * Cleanup
   */
  destroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleOnline);
      window.removeEventListener('offline', this.handleOffline);
    }
    
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
    
    this.listeners = [];
  }
}

export const networkDetector = NetworkDetector.getInstance();