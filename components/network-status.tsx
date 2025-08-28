'use client';

import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Wifi, WifiOff, AlertCircle, CheckCircle } from 'lucide-react';
import { networkDetector } from '@/utils/network-detector';
import { useOffline } from '@/hooks/use-offline';
import { cn } from '@/lib/utils';

interface NetworkStatusProps {
  className?: string;
  showDetails?: boolean;
}

/**
 * Network status indicator component
 */
export function NetworkStatus({ className, showDetails = false }: NetworkStatusProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [showStatus, setShowStatus] = useState(false);
  const { queueSize, clearQueue } = useOffline();

  useEffect(() => {
    // Subscribe to network status changes
    const unsubscribe = networkDetector.subscribe((online) => {
      setIsOnline(online);
      setShowStatus(true);
      
      // Auto-hide after 5 seconds if online
      if (online) {
        setTimeout(() => setShowStatus(false), 5000);
      }
    });

    // Get initial status
    const status = networkDetector.getStatus();
    setIsOnline(status.isOnline);

    return unsubscribe;
  }, []);

  // Don't show if online and no queued actions
  if (isOnline && queueSize === 0 && !showStatus && !showDetails) {
    return null;
  }

  return (
    <div className={cn('fixed top-4 right-4 z-50', className)}>
      <div className={cn(
        'bg-white border border-gray-200 rounded-lg shadow-lg p-3 transition-all duration-300',
        isOnline ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
      )}>
        <div className="flex items-center gap-3">
          {/* Status Icon */}
          <div className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center',
            isOnline ? 'bg-green-100' : 'bg-red-100'
          )}>
            {isOnline ? (
              <CheckCircle className="w-4 h-4 text-green-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600" />
            )}
          </div>

          {/* Status Text */}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className={cn(
                'font-medium text-sm',
                isOnline ? 'text-green-800' : 'text-red-800'
              )}>
                {isOnline ? 'Online' : 'Offline'}
              </span>
              
              {isOnline ? (
                <Wifi className="w-4 h-4 text-green-600" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-600" />
              )}
            </div>
            
            {queueSize > 0 && (
              <div className="text-xs text-gray-600 mt-1">
                {queueSize} action{queueSize === 1 ? '' : 's'} queued
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {!isOnline && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => networkDetector.checkConnectivity()}
                className="text-xs"
              >
                Retry
              </Button>
            )}
            
            {queueSize > 0 && isOnline && (
              <Button
                size="sm"
                variant="outline"
                onClick={clearQueue}
                className="text-xs"
              >
                Clear Queue
              </Button>
            )}
            
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowStatus(false)}
              className="text-xs"
            >
              ×
            </Button>
          </div>
        </div>

        {/* Detailed Status */}
        {showDetails && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-600 space-y-1">
              <div>Last check: {new Date().toLocaleTimeString()}</div>
              {!isOnline && (
                <div>Some features are temporarily unavailable</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Simple network status badge
 */
export function NetworkStatusBadge() {
  const { isOnline, queueSize } = useOffline();

  if (isOnline && queueSize === 0) return null;

  return (
    <Badge 
      variant={isOnline ? "default" : "destructive"}
      className="fixed bottom-4 right-4 z-40"
    >
      {isOnline ? (
        <>
          <Wifi className="w-3 h-3 mr-1" />
          Online {queueSize > 0 && `(${queueSize} queued)`}
        </>
      ) : (
        <>
          <WifiOff className="w-3 h-3 mr-1" />
          Offline
        </>
      )}
    </Badge>
  );
}