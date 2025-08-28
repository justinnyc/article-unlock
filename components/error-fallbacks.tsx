'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Home, Wifi } from 'lucide-react';
import Link from 'next/link';

/**
 * Fallback component for trending articles widget
 */
export function TrendingArticlesFallback() {
  return (
    <Card className="p-6 bg-orange-50 border-orange-200">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-6 h-6 text-orange-600" />
        <div>
          <h3 className="font-medium text-orange-800">Trending articles unavailable</h3>
          <p className="text-sm text-orange-700 mt-1">
            We're having trouble loading trending articles. This doesn't affect the main article unlocking feature.
          </p>
        </div>
      </div>
    </Card>
  );
}

/**
 * Fallback component for recent searches
 */
export function RecentSearchesFallback() {
  return (
    <Card className="p-6 bg-blue-50 border-blue-200">
      <div className="text-center">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <RefreshCw className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="font-medium text-blue-800 mb-2">Search history unavailable</h3>
        <p className="text-sm text-blue-700">
          Your recent searches couldn't be loaded, but you can still search for new articles above.
        </p>
      </div>
    </Card>
  );
}

/**
 * Fallback component for archive services
 */
export function ArchiveServicesFallback() {
  return (
    <Card className="p-6 bg-gray-50 border-gray-200">
      <div className="text-center">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Wifi className="w-6 h-6 text-gray-600" />
        </div>
        <h3 className="font-medium text-gray-700 mb-2">Archive services temporarily unavailable</h3>
        <p className="text-sm text-gray-600 mb-4">
          Our archive service selection is having issues. You can still try these manual options:
        </p>
        <div className="space-y-2">
          <a
            href="https://12ft.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm"
          >
            Try 12ft.io manually
          </a>
          <a
            href="https://archive.is/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 text-sm"
          >
            Try Archive.is manually
          </a>
        </div>
      </div>
    </Card>
  );
}

/**
 * Generic error fallback with customizable content
 */
interface ErrorFallbackProps {
  title?: string;
  message?: string;
  showRetry?: boolean;
  showHome?: boolean;
  onRetry?: () => void;
  className?: string;
}

export function ErrorFallback({
  title = 'Something went wrong',
  message = 'This feature is temporarily unavailable. Please try again later.',
  showRetry = true,
  showHome = false,
  onRetry,
  className
}: ErrorFallbackProps) {
  return (
    <Card className={`p-6 bg-red-50 border-red-200 ${className}`}>
      <div className="text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6 text-red-600" />
        </div>
        
        <h3 className="font-medium text-red-800 mb-2">{title}</h3>
        <p className="text-sm text-red-700 mb-4">{message}</p>
        
        <div className="flex gap-2 justify-center">
          {showRetry && onRetry && (
            <Button size="sm" variant="outline" onClick={onRetry}>
              <RefreshCw className="w-4 h-4 mr-1" />
              Try Again
            </Button>
          )}
          
          {showHome && (
            <Link href="/">
              <Button size="sm" variant="outline">
                <Home className="w-4 h-4 mr-1" />
                Go Home
              </Button>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}

/**
 * Minimal error indicator for small spaces
 */
export function ErrorIndicator({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

/**
 * Loading state fallback
 */
export function LoadingFallback({ message = 'Loading...' }: { message?: string }) {
  return (
    <Card className="p-6">
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>
      <p className="text-center text-gray-500 text-sm mt-4">{message}</p>
    </Card>
  );
}