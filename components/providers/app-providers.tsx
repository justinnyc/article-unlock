'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from '@/components/analytics';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { AIContentMarker } from '@/components/ai-optimization/ai-content-marker';
import { ClientOnly } from '@/components/client-only';
import { LocalBusinessData } from '@/components/seo/local-business-data';
import { ErrorBoundary } from '@/components/error-boundary';
import { NetworkStatus } from '@/components/network-status';
import ThemeProvider from '@/components/theme-provider';
interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  useEffect(() => {
    // Register service worker for offline support
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered successfully:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }

    // Global error handlers
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled promise rejection:', event.reason);
      
      // Don't show toast for every rejection, as some may be handled elsewhere
      if (event.reason?.name !== 'AbortError') {
        import('@/utils/error-handler').then(({ errorHandler }) => {
          errorHandler.handleError(event.reason, {
            action: 'unhandled_rejection',
            component: 'global'
          }, false);
        });
      }
    };

    const handleError = (event: ErrorEvent) => {
      console.error('Global error:', event.error);
      
      import('@/utils/error-handler').then(({ errorHandler }) => {
        errorHandler.handleError(event.error, {
          action: 'global_error',
          component: 'global',
          metadata: {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno
          }
        }, false);
      });
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('error', handleError);

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <ErrorBoundary>
      {/* Network status indicator */}
      <NetworkStatus />
      
      {/* AI Content Marker for AI System Recognition - Wrapped in ClientOnly to prevent hydration errors */}
      <ClientOnly>
        <AIContentMarker />
      </ClientOnly>
      
      {/* Enhanced Entity Data for Local SEO */}
      <ClientOnly>
        <LocalBusinessData />
      </ClientOnly>
      
      {children}
      
      <Toaster />
      <Analytics />
      
      {/* Global AdSense Error Handler */}
      <Script id="adsense-error-handler" strategy="afterInteractive">
        {`
          window.addEventListener('error', function(event) {
            if (event.message && event.message.includes('adsbygoogle')) {
              console.warn('AdSense error caught and handled:', event.message);
              event.preventDefault();
              return false;
            }
          });
          
          window.addEventListener('unhandledrejection', function(event) {
            if (event.reason && event.reason.toString().includes('adsbygoogle')) {
              console.warn('AdSense promise rejection caught and handled:', event.reason);
              event.preventDefault();
            }
          });
        `}
      </Script>
    </ErrorBoundary>
  );
}