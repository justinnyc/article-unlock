'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, RefreshCw, ExternalLink, ArrowLeft, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { cn } from '@/lib/utils';
import { AdSenseUnit } from '@/components/adsense/adsense-unit';
interface ErrorPageProps {
  url: string;
  error: string;
  errorCode?: string;
  errorDetails?: string;
  errorStack?: string;
  attemptedServices?: string[];
  fallbackOptions?: Array<{
    service: string;
    url: string;
    description: string;
    confidence?: string;
    requiresCaptcha?: boolean;
  }>;
  retryCount?: number;
  responseTime?: number;
  onRetry?: () => void;
  onClose?: () => void;
}

export function ErrorPage({
  url,
  error,
  errorCode,
  errorDetails,
  errorStack,
  attemptedServices = [],
  fallbackOptions = [],
  retryCount = 0,
  responseTime,
  onRetry,
  onClose
}: ErrorPageProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const domain = url ? new URL(url).hostname : '';

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email && !showFeedback) {
      setShowFeedback(true);
      return;
    }
    
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/log-error', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url,
          error,
          userEmail: email.trim() || undefined,
          errorStack,
          attemptedServices,
          responseTime,
          domain
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        
        // Track in analytics
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'error_report_submitted', {
            'event_category': 'error',
            'event_label': domain,
            'has_email': !!email
          });
        }
      } else {
        throw new Error('Failed to submit error report');
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenFallback = (fallbackUrl: string) => {
    // Track fallback usage
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'fallback_service_used', {
        'event_category': 'error_recovery',
        'event_label': domain
      });
    }
    
    window.open(fallbackUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        <div className="md:w-2/3">
          <Card className="p-8 mb-8">
            <div className="text-center mb-8">
              <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Unable to Load Article
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                {error || 'We couldn\'t extract this article for our beautiful reader format.'}
              </p>
              
              {/* User-facing error details */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg text-left">
                <h4 className="font-semibold text-sm mb-2">Article Details:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li><strong>URL:</strong> {url}</li>
                  <li><strong>Domain:</strong> {domain}</li>
                  {attemptedServices.length > 0 && (
                    <li><strong>Attempted Services:</strong> {attemptedServices.join(', ')}</li>
                  )}
                </ul>
              </div>
              
              <div className="space-y-3 mb-6">
                {onRetry && (
                  <Button 
                    onClick={onRetry} 
                    className="bg-blue-600 hover:bg-blue-700 w-full"
                    disabled={retryCount >= 3 || isSubmitting}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    {retryCount >= 3 ? 'Max Retries Reached' : `Retry Extraction ${retryCount > 0 ? `(${retryCount}/3)` : ''}`}
                  </Button>
                )}
                
                {onClose && (
                  <Button 
                    onClick={onClose} 
                    variant="outline" 
                    className="w-full"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                  </Button>
                )}
              </div>
            </div>
            
            {/* Fallback Options */}
            {fallbackOptions.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 text-center">Try These Alternative Services:</h3>
                <div className="space-y-3">
                  {fallbackOptions.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleOpenFallback(option.url)}
                      className="w-full p-4 border rounded-lg hover:bg-gray-50 transition text-left"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{option.service}</h4>
                          <p className="text-sm text-gray-600">{option.description}</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {option.confidence && (
                              <Badge variant="outline" className={cn(
                                "text-xs",
                                option.confidence === 'High' ? "text-green-600 border-green-300" :
                                option.confidence === 'Medium' ? "text-yellow-600 border-yellow-300" :
                                "text-gray-600 border-gray-300"
                              )}>
                                {option.confidence} success rate
                              </Badge>
                            )}
                            {option.requiresCaptcha && (
                              <Badge variant="outline" className="text-xs text-orange-600 border-orange-300">
                                Requires CAPTCHA
                              </Badge>
                            )}
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* AdSense - Main Content Ad */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-400 text-center mb-2">Advertisement</div>
              <AdSenseUnit
                adSlot={ADSENSE_CONFIG.adSlots.inContentRectangle}
                adFormat="auto"
                fullWidthResponsive={true}
                style={{ display: 'block', textAlign: 'center', minHeight: '250px' }}
              />
            </div>
            
            {/* Error Reporting Form */}
            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <Shield className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-900">Help Us Improve</h3>
                  <p className="text-sm text-blue-700">
                    We automatically log these issues to improve our service. Would you like to be notified when this article becomes available?
                  </p>
                </div>
              </div>
              
              {!submitted ? (
                <form onSubmit={handleSubmitFeedback} className="space-y-4">
                  {showFeedback && (
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-blue-700 mb-1">
                        Your email address (optional)
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        disabled={isSubmitting}
                      />
                      <p className="text-xs text-blue-600 mt-1">
                        We'll only use this to notify you about this specific article
                      </p>
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className={cn(
                        "flex-1 bg-blue-600 hover:bg-blue-700 text-white",
                        showFeedback ? "" : "w-full"
                      )}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                          Submitting...
                        </>
                      ) : showFeedback ? (
                        "Notify Me When Fixed"
                      ) : (
                        "Report This Issue"
                      )}
                    </Button>
                    
                    {showFeedback && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowFeedback(false)}
                        disabled={isSubmitting}
                        className="flex-1"
                      >
                        Skip & Close
                      </Button>
                    )}
                  </div>
                </form>
              ) : (
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-green-800 font-medium">Thank you for your feedback!</p>
                  <p className="text-sm text-green-700 mt-1">
                    {email ? `We'll notify you at ${email} when this issue is fixed.` : 'We appreciate your report.'}
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="md:w-1/3">
          <Card className="p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Why This Happens</h3>
            <p className="text-sm text-gray-600 mb-4">
              Some websites use advanced protection techniques that prevent content extraction. This can include:
            </p>
            <ul className="text-sm text-gray-600 space-y-2 mb-4">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>Dynamic JavaScript-based paywalls</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>Bot detection systems</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>Content that loads after initial page render</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span>Temporary service outages</span>
              </li>
            </ul>
            <p className="text-sm text-gray-600">
          
          {/* Main error message */}
              The alternative services we suggest often use different approaches that may work better for specific sites.
            </p>
          </Card>
          
          {/* Error code for technical users */}
          {errorCode && (
            <div className="mb-4 p-3 bg-gray-100 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Error Code</p>
              <p className="text-sm font-mono text-gray-700">{errorCode}</p>
            </div>
          )}
          
          {/* Additional error details */}
          {errorDetails && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-left">
              <h4 className="font-semibold text-blue-800 mb-2">What happened:</h4>
              <p className="text-blue-700 text-sm">{errorDetails}</p>
            </div>
          )}
          
          {/* AdSense - Sidebar Ad */}
          <div className="sticky top-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-400 text-center mb-2">Advertisement</div>
              <AdSenseUnit
                adSlot={ADSENSE_CONFIG.adSlots.sidebarSticky}
                adFormat="auto"
                style={{ display: 'block', minHeight: '300px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}