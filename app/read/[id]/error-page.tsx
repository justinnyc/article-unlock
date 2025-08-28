'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, RefreshCw, ExternalLink, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ErrorPage } from '@/components/error-page';

interface ArticleErrorPageProps {
  url: string;
  error: string;
  retryCount?: number;
  responseTime?: number;
  onRetry?: () => void;
}

export default function ArticleErrorPage({
  url,
  error,
  retryCount = 0,
  responseTime,
  onRetry
}: ArticleErrorPageProps) {
  const router = useRouter();
  const [fallbackOptions, setFallbackOptions] = useState<any[]>([]);
  
  useEffect(() => {
    // Generate fallback options based on the URL
    const generateFallbackOptions = () => {
      const decodedUrl = decodeURIComponent(url);
      return [
        {
          service: 'RemovePaywall',
          url: `https://www.removepaywall.com/${decodedUrl.replace(/^https?:\/\//, '')}`,
          description: 'Specialized paywall bypass service',
          confidence: 'High'
        },
        {
          service: 'Archive.is',
          url: `https://archive.is/?run=1&url=${encodeURIComponent(decodedUrl)}`,
          description: 'May require CAPTCHA but often works for local news sites',
          confidence: 'High',
          requiresCaptcha: true
        },
        {
          service: 'Wayback Machine',
          url: `https://web.archive.org/web/*/${decodedUrl}`,
          description: 'Check if an archived version exists',
          confidence: 'Medium'
        }
      ];
    };
    
    setFallbackOptions(generateFallbackOptions());
    
    // Log error to our analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'article_error', {
        'event_category': 'error',
        'event_label': new URL(decodeURIComponent(url)).hostname,
        'value': retryCount
      });
    }
    
    // Automatically log the error to our backend
    const logError = async () => {
      try {
        await fetch('/api/log-error', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: decodeURIComponent(url),
            error,
            domain: new URL(decodeURIComponent(url)).hostname,
            responseTime
          }),
        });
      } catch (e) {
        console.error('Failed to log error:', e);
      }
    };
    
    logError();
  }, [url, error, retryCount]);

  return (
    <ErrorPage
      url={decodeURIComponent(url)}
      error={error}
      fallbackOptions={fallbackOptions}
      retryCount={retryCount}
      responseTime={responseTime}
      onRetry={onRetry}
      onClose={() => router.push('/')}
    />
  );
}