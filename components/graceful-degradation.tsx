'use client';

import { useState, useEffect, ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GracefulDegradationProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorMessage?: string;
  retryAction?: () => void;
  className?: string;
}

/**
 * Component that provides graceful degradation when child components fail
 */
export function GracefulDegradation({
  children,
  fallback,
  errorMessage = 'This feature is temporarily unavailable',
  retryAction,
  className
}: GracefulDegradationProps) {
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    setHasError(false);
    if (retryAction) {
      retryAction();
    }
  };

  // Reset error state when children change
  useEffect(() => {
    setHasError(false);
  }, [children]);

  if (hasError) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <Card className={cn('p-6 bg-yellow-50 border-yellow-200', className)}>
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-yellow-800 font-medium">{errorMessage}</p>
            <p className="text-yellow-700 text-sm mt-1">
              Please try refreshing or check your internet connection.
            </p>
          </div>
          {retryAction && (
            <Button
              size="sm"
              variant="outline"
              onClick={handleRetry}
              disabled={retryCount >= 3}
              className="text-yellow-700 border-yellow-300"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              {retryCount >= 3 ? 'Max Retries' : 'Retry'}
            </Button>
          )}
        </div>
      </Card>
    );
  }

  try {
    return <>{children}</>;
  } catch (error) {
    setHasError(true);
    return null;
  }
}

/**
 * HOC for wrapping components with graceful degradation
 */
export function withGracefulDegradation<P extends object>(
  Component: React.ComponentType<P>,
  options: {
    fallback?: ReactNode;
    errorMessage?: string;
    retryAction?: () => void;
  } = {}
) {
  return function GracefullyDegradedComponent(props: P) {
    return (
      <GracefulDegradation
        fallback={options.fallback}
        errorMessage={options.errorMessage}
        retryAction={options.retryAction}
      >
        <Component {...props} />
      </GracefulDegradation>
    );
  };
}

/**
 * Skeleton loader component for graceful loading states
 */
interface SkeletonProps {
  className?: string;
  lines?: number;
  showImage?: boolean;
  showButton?: boolean;
}

export function Skeleton({ 
  className, 
  lines = 3, 
  showImage = false, 
  showButton = false 
}: SkeletonProps) {
  return (
    <div className={cn('animate-pulse', className)}>
      {showImage && (
        <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
      )}
      
      <div className="space-y-3">
        {Array.from({ length: lines }, (_, i) => (
          <div
            key={i}
            className={cn(
              'h-4 bg-gray-200 rounded',
              i === lines - 1 ? 'w-3/4' : 'w-full'
            )}
          ></div>
        ))}
      </div>
      
      {showButton && (
        <div className="w-24 h-8 bg-gray-200 rounded mt-4"></div>
      )}
    </div>
  );
}

/**
 * Component for handling loading and error states
 */
interface AsyncStateProps {
  isLoading: boolean;
  error?: string | null;
  children: ReactNode;
  loadingComponent?: ReactNode;
  errorComponent?: ReactNode;
  onRetry?: () => void;
  className?: string;
}

export function AsyncState({
  isLoading,
  error,
  children,
  loadingComponent,
  errorComponent,
  onRetry,
  className
}: AsyncStateProps) {
  if (isLoading) {
    return (
      <div className={className}>
        {loadingComponent || (
          <Skeleton lines={3} showImage={true} showButton={true} />
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div className={className}>
        {errorComponent || (
          <Card className="p-6 bg-red-50 border-red-200">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <div className="flex-1">
                <p className="text-red-800 font-medium">Unable to load content</p>
                <p className="text-red-700 text-sm mt-1">{error}</p>
              </div>
              {onRetry && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onRetry}
                  className="text-red-700 border-red-300"
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Retry
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}

/**
 * Progressive enhancement wrapper
 */
interface ProgressiveEnhancementProps {
  feature: string;
  fallback: ReactNode;
  children: ReactNode;
  requirements?: {
    javascript?: boolean;
    fetch?: boolean;
    localStorage?: boolean;
    serviceWorker?: boolean;
  };
}

export function ProgressiveEnhancement({
  feature,
  fallback,
  children,
  requirements = {}
}: ProgressiveEnhancementProps) {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if all requirements are met
    const checks = {
      javascript: true, // We're running JavaScript if this executes
      fetch: typeof fetch !== 'undefined',
      localStorage: typeof localStorage !== 'undefined',
      serviceWorker: 'serviceWorker' in navigator,
      ...requirements
    };

    const allSupported = Object.entries(checks).every(([key, required]) => {
      if (!required) return true; // Not required
      
      switch (key) {
        case 'javascript':
          return true;
        case 'fetch':
          return typeof fetch !== 'undefined';
        case 'localStorage':
          return typeof localStorage !== 'undefined';
        case 'serviceWorker':
          return 'serviceWorker' in navigator;
        default:
          return true;
      }
    });

    setIsSupported(allSupported);
  }, [requirements]);

  if (!isSupported) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}