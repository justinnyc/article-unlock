'use client';

import { useState, useEffect } from 'react';
import { offlineManager } from '@/utils/offline-manager';
import { OfflineState } from '@/types/error-types';

/**
 * Hook for managing offline state and queued actions
 */
export function useOffline() {
  const [offlineState, setOfflineState] = useState<OfflineState>(() => 
    offlineManager.getState()
  );

  useEffect(() => {
    // Subscribe to offline state changes
    const unsubscribe = offlineManager.subscribe(setOfflineState);
    
    // Initial state sync
    setOfflineState(offlineManager.getState());
    
    return unsubscribe;
  }, []);

  const queueAction = (action: string, data: any) => {
    if (!offlineState.isOnline) {
      offlineManager.queueAction(action, data);
    }
  };

  const clearQueue = () => {
    offlineManager.clearQueue();
  };

  return {
    isOnline: offlineState.isOnline,
    lastOnline: offlineState.lastOnline,
    queuedActions: offlineState.queuedActions,
    queueSize: offlineState.queuedActions.length,
    queueAction,
    clearQueue
  };
}