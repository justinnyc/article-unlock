'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Loader2, ExternalLink, Archive, Info, CheckCircle, AlertCircle, BookOpen, Shield, TrendingUp, Zap } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { api } from '@/utils/api-client';
import { errorHandler } from '@/utils/error-handler';
import { validateWithFriendlyErrors } from '@/utils/validation-schemas';
import { DisclaimerTooltip } from '@/components/disclaimer-tooltip';
import { ClientOnly } from '@/components/client-only';
import { SmartServiceSelector } from '@/components/smart-service-selector';
import { TrendingArticlesWidget } from '@/components/trending-articles-widget';
import { SiteIndicator, PaywallDifficultyBadge } from '@/components/site-indicators';
import { checkRateLimit } from '@/utils/rate-limiter';
import { validateAndSanitizeUrl } from '@/utils/url-validator';
import { saveSuccessfulArchive } from '@/utils/service-recommendations';
import { PaywallRouter } from '@/utils/paywall-router';

const urlSchema = z.object({
  url: z.string().url('Please enter a valid URL'),
});

type UrlForm = z.infer<typeof urlSchema>;

export function HeroSection() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [archivedUrl, setArchivedUrl] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [domainRecommendations, setDomainRecommendations] = useState<Record<string, string>>({});
  const [showReaderOption, setShowReaderOption] = useState(false);
  const [isNYTimes, setIsNYTimes] = useState(false);
  const [isBusinessInsider, setIsBusinessInsider] = useState(false);
  const [extractionConfidence, setExtractionConfidence] = useState<number>(0);
  const [detectedDomain, setDetectedDomain] = useState<string>('');
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Check if there's a trending article to unlock from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const articleParam = urlParams.get('article');
    if (articleParam) {
      // Auto-fill the URL input with the trending article
      const decodedUrl = decodeURIComponent(articleParam);
      setValue('url', decodedUrl);
      // Auto-submit after a short delay
      setTimeout(() => {
        handleSubmit(onSubmit)();
      }, 500);
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<UrlForm>({
    resolver: zodResolver(urlSchema),
  });

  const watchedUrl = watch('url');

  // Update detected domain when URL changes
  useEffect(() => {
    if (watchedUrl) {
      try {
        const url = watchedUrl.startsWith('http') ? watchedUrl : `https://${watchedUrl}`;
        const domain = new URL(url).hostname.replace('www.', '');
        setDetectedDomain(domain);
      } catch {
        setDetectedDomain('');
      }
    } else {
      setDetectedDomain('');
    }
  }, [watchedUrl]);

  const onSubmit = async (data: UrlForm) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage('');
    setShowReaderOption(false);
    setIsNYTimes(false);
    setIsBusinessInsider(false);
    setExtractionConfidence(0);
    setIsNavigating(false);

    // Validate input with user-friendly errors
    const validation = validateWithFriendlyErrors(urlSchema, data);
    if (!validation.success) {
      setError(validation.errors[0]?.message || 'Invalid input');
      setIsLoading(false);
      return;
    }

    // Only check rate limit on client
    if (isMounted && !checkRateLimit()) {
      setError('Too many requests. Please wait a minute before trying again.');
      setIsLoading(false);
      return;
    }

    // Validate and sanitize URL
    let sanitizedUrl: string;
    try {
      sanitizedUrl = validateAndSanitizeUrl(data.url);
    } catch (validationError: any) {
      setError(validationError.message || 'Invalid URL format');
      setIsLoading(false);
      return;
    }

    const domain = new URL(sanitizedUrl).hostname.replace('www.', '');
    const siteInfo = PaywallRouter.getSiteInfo(sanitizedUrl);

    // Check if this is NY Times or Business Insider
    const isNYTimesUrl = sanitizedUrl.includes('nytimes.com');
    const isBusinessInsiderUrl = sanitizedUrl.includes('businessinsider.com');
    setIsNYTimes(isNYTimesUrl);
    setIsBusinessInsider(isBusinessInsiderUrl);

    try {
      // Only access localStorage after mounting
      if (isMounted) {
        const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        const newSearch = {
          url: sanitizedUrl,
          timestamp: new Date().toISOString(),
          id: Date.now().toString(),
        };
        
        const updatedSearches = [newSearch, ...recentSearches.slice(0, 9)];
        localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
      }

      // Use the master extraction API for intelligent routing
      setSuccessMessage(`Analyzing ${siteInfo.name} article with specialized extraction...`);
      
      const response = await api.post('/api/extract-master', { url: sanitizedUrl });
      
      if (response.success && !response.requiresExternal) {
        // Successful extraction - prepare article data for reader
        const articleData = {
          title: response.title || 'Untitled Article',
          content: response.content || '',
          author: response.author,
          publishDate: response.date,
          readingTime: response.readingTime || (response.wordCount ? Math.ceil(response.wordCount / 200) : undefined),
          domain: domain,
          originalUrl: sanitizedUrl,
          excerpt: response.content ? response.content.substring(0, 200) + '...' : undefined,
          extractionMethod: response.extractionMethod,
          confidence: response.confidence,
          wordCount: response.wordCount
        };

        // Cache the content for the reader page
        if (isMounted) {
          sessionStorage.setItem(`article_content_${sanitizedUrl}`, JSON.stringify(articleData));
        }
        
        setShowReaderOption(true);
        setExtractionConfidence(response.confidence || 0);
        setOriginalUrl(sanitizedUrl);
        
        if (response.confidence >= 85) {
          setSuccessMessage(`${response.siteName || siteInfo.name} article extracted successfully! (${response.confidence}% confidence) Opening in our beautiful reader...`);
          
          // Navigate to reader after showing success message
          setIsNavigating(true);
          setTimeout(() => {
            const encodedUrl = encodeURIComponent(sanitizedUrl);
            router.push(`/read/${encodedUrl}`);
          }, 2000);
        } else if (response.confidence >= 60) {
          setSuccessMessage(`${response.siteName || siteInfo.name} article partially extracted (${response.confidence}% confidence). ${response.warning || 'Some content may be missing.'}`);
        }
        
        // Track successful internal extraction for ad revenue
        if (isMounted && typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'article_extracted_master', {
            'event_category': 'monetization',
            'event_label': response.siteName || siteInfo.name,
            'value': response.wordCount || 0
          });
        }
      } else if (response.requiresExternal) {
        // External viewing required
        setSuccessMessage(`${response.siteName || siteInfo.name} requires external viewing for best results. Opening archive service...`);
        if (response.externalUrl) {
          window.open(response.externalUrl, '_blank');
          setArchivedUrl(response.externalUrl);
          setOriginalUrl(sanitizedUrl);
        }
      } else {
        // Extraction failed - show fallback options
        setError(`Unable to extract ${response.siteName || siteInfo.name} content. Try these alternative services:`);
        if (response.fallbackOptions && response.fallbackOptions.length > 0) {
          // Convert fallback options to services format for modal
          setServices(response.fallbackOptions.map((option: any) => ({
            name: option.service,
            url: option.url,
            description: option.description,
            requiresCaptcha: option.requiresCaptcha !== 'No',
            successRate: option.confidence?.toLowerCase() || 'medium',
            icon: option.service === 'Archive.is' ? '🔒' : 
                  option.service === 'RemovePaywall' ? '🔓' : 
                  option.service === 'Browser Extension' ? '🧩' : '🔧',
            priority: 1,
            recommended: option.confidence === 'High' || option.confidence === 'Highest'
          })));
          setCurrentUrl(sanitizedUrl);
          setOriginalUrl(sanitizedUrl);
          setShowServiceModal(true);
        }
      }
      
      // Track URL submission
      if (isMounted && typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'url_submitted_master', {
          'event_category': 'engagement',
          'event_label': siteInfo.name,
          'custom_parameter_1': sanitizedUrl
        });
      }
    } catch (apiError: any) {
      // Handle error through centralized error handler
      const standardError = errorHandler.handleError(apiError, {
        action: 'extract_article',
        component: 'HeroSection',
        url: sanitizedUrl
      }, false);

      setError(
        standardError.message ||
        `Unable to process this ${siteInfo.name} article. The website may be blocking archive services.`
      );
      
      // Provide fallback options based on site type
      const fallbackServices = PaywallRouter.getOptimalStrategy(sanitizedUrl).map(method => ({
        name: method === 'RemovePaywall' ? 'RemovePaywall' :
              method === 'Archive.is' ? 'Archive.is' :
              method === '12ft.io' ? '12ft Ladder' : method,
        url: method === 'RemovePaywall' ? `https://www.removepaywall.com/${sanitizedUrl.replace(/^https?:\/\//, '')}` :
             method === 'Archive.is' ? `https://archive.is/?run=1&url=${encodeURIComponent(sanitizedUrl)}` :
             method === '12ft.io' ? `https://12ft.io/${sanitizedUrl}` : '#',
        description: method === 'RemovePaywall' ? 'Specialized paywall bypass' :
                    method === 'Archive.is' ? 'Reliable archive service' :
                    method === '12ft.io' ? 'Quick paywall bypass' : 'Alternative method',
        requiresCaptcha: method === 'Archive.is',
        successRate: 'high',
        icon: method === 'RemovePaywall' ? '🔓' : 
              method === 'Archive.is' ? '🔒' : 
              method === '12ft.io' ? '🪜' : '🔧',
        priority: 1,
        recommended: true
      }));
      
      setServices(fallbackServices);
      setCurrentUrl(sanitizedUrl);
      setOriginalUrl(sanitizedUrl);
      setShowServiceModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceSelection = async (service: any) => {
    // Save successful service for future recommendations
    if (isMounted) {
      saveSuccessfulArchive(currentUrl, service.name);
    }
    
    // Open the service
    window.open(service.url, '_blank');
    
    setSuccessMessage(
      service.requiresCaptcha 
        ? `${service.name} opened! You may need to complete a quick security check, then your article will appear.`
        : `${service.name} opened! Your article should appear immediately.`
    );
    
    setArchivedUrl(service.url);
    setShowReaderOption(false);
    
    // Track service selection
    if (isMounted && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_selected_master', {
        'event_category': 'engagement',
        'event_label': service.name,
        'custom_parameter_1': currentUrl
      });
    }
    
    setShowServiceModal(false);
  };

  const openInReader = () => {
    if (originalUrl) {
      setIsNavigating(true);
      const encodedUrl = encodeURIComponent(originalUrl);
      router.push(`/read/${encodedUrl}`);
    }
  };

  const openOriginalArchive = () => {
    if (archivedUrl) {
      window.open(archivedUrl, '_blank');
    }
  };

  return (
    <section 
      className="container mx-auto px-4 py-16 md:py-24"
      itemScope 
      itemType="https://schema.org/WebApplication"
    >
      <meta itemProp="applicationCategory" content="UtilitiesApplication" />
      <meta itemProp="operatingSystem" content="Any" />
      <meta itemProp="offers" content="Free" />
      <meta itemProp="featureList" content="Bypass paywalls on 50+ news sites, No downloads required, Works with NYTimes, WSJ, Bloomberg" />
      
      {/* Primary H1 with main keywords for SEO */}
      <h1 className="sr-only">Free Paywall Bypass Tool - Unlock Articles from 50+ News Sites</h1>
      
      {/* Wrap client-only components */}
      <ClientOnly>
        {showServiceModal && (
          <SmartServiceSelector
            services={services}
            url={currentUrl}
            onServiceSelect={handleServiceSelection}
            onClose={() => setShowServiceModal(false)}
            domainRecommendations={domainRecommendations}
          />
        )}
      </ClientOnly>
      
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Content */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Archive className="h-12 w-12 text-blue-600 mr-3" aria-hidden="true" />
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
              Smart Article Unlock
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
            Intelligent extraction for 25+ major news sites with specialized handling for each publication.
          </p>
          
          <div className="flex items-center justify-center text-sm text-gray-500 mb-8">
            <Zap className="h-4 w-4 mr-2" aria-hidden="true" />
            <span>Advanced routing with site-specific optimization for NY Times, WSJ, Bloomberg, and more</span>
          </div>
        </div>

        {/* URL Input Form */}
        <Card className="p-8 shadow-lg border-0 bg-gray-50">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" role="search" aria-label="Article URL search">
            <div className="space-y-2">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label htmlFor="article-url" className="sr-only">Enter article URL</label>
                  <Input
                    {...register('url')}
                    id="article-url"
                    placeholder="Paste article URL here (nytimes.com, wsj.com, medium.com, etc.)"
                    className="h-14 text-lg px-6 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    disabled={isLoading || isNavigating}
                    aria-describedby="url-error"
                  />
                  {errors.url && (
                    <p id="url-error" className="text-red-500 text-sm mt-2 text-left" role="alert">{errors.url.message}</p>
                  )}
                  
                  {/* Below Input Field Disclaimer */}
                  <p 
                    className="text-left mt-2 opacity-80" 
                    style={{ 
                      color: '#6B7280', 
                      fontSize: '11px',
                      opacity: 0.8 
                    }}
                    aria-label="Content creators rights acknowledgment"
                  >
                    By using this service, you acknowledge content creators' rights
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <Button
                    type="submit"
                    disabled={isLoading || isNavigating}
                    size="lg"
                    className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-all duration-200 hover:scale-105"
                    aria-label={isLoading ? "Extracting article..." : isNavigating ? "Opening reader..." : "Extract article"}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                        <span>Extracting...</span>
                      </>
                    ) : isNavigating ? (
                      <>
                        <BookOpen className="mr-2 h-5 w-5" aria-hidden="true" />
                        <span>Opening Reader...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2 h-5 w-5" aria-hidden="true" />
                        <span>Smart Extract</span>
                      </>
                    )}
                  </Button>
                  
                  {/* Collapsible Disclaimer Icon */}
                  <DisclaimerTooltip />
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              <p>Specialized extraction for NY Times, WSJ, Bloomberg, Medium, and 20+ other major publications.</p>
            </div>
          </form>

          {/* Site Detection */}
          {detectedDomain && (
            <div className="mt-6">
              <SiteIndicator domain={detectedDomain} />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg" role="alert" aria-live="assertive">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-red-700 font-medium">{error}</p>
                  <div className="mt-3 space-y-2">
                    <p className="text-sm text-gray-600">Alternative options:</p>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Try the services in the popup modal</li>
                      <li>• Use browser extensions for instant access</li>
                      <li>• Check if your library offers free access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {successMessage && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg" role="status" aria-live="polite">
              <div className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <p className="text-green-700 font-medium">{successMessage}</p>
                  <p className="text-sm text-green-600 mt-1">Smart extraction successful! 🎉</p>
                  
                  {/* Extraction confidence display */}
                  {extractionConfidence > 0 && (
                    <div className="mt-3 p-3 bg-white border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-900">Extraction Quality:</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all ${
                                extractionConfidence >= 90 ? 'bg-green-500' :
                                extractionConfidence >= 70 ? 'bg-yellow-500' :
                                'bg-orange-500'
                              }`}
                              style={{ width: `${extractionConfidence}%` }}
                              role="progressbar"
                              aria-valuenow={extractionConfidence}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            />
                          </div>
                          <span className="text-sm font-bold text-green-700">{extractionConfidence}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Reader Options */}
                  {showReaderOption && !isNavigating && (
                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                      <Button
                        onClick={openInReader}
                        className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                        disabled={isNavigating}
                      >
                        <BookOpen className="w-4 h-4 mr-2" aria-hidden="true" />
                        Read in Beautiful Format
                      </Button>
                    </div>
                  )}

                  {/* Navigation indicator */}
                  {isNavigating && (
                    <div className="mt-4 flex items-center justify-center gap-2 text-blue-600">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span className="text-sm font-medium">Opening article reader...</span>
                    </div>
                  )}
                  
                  {/* External Link Option */}
                  {!showReaderOption && archivedUrl && (
                    <div className="mt-4">
                      <Button
                        onClick={openOriginalArchive}
                        variant="outline"
                        className="text-gray-600"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                        Open External Archive
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Trending Articles Widget */}
        <div className="mt-12">
          <TrendingArticlesWidget />
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Intelligent Routing</h3>
            <p className="text-gray-600">Site-specific extraction strategies for 25+ major publications with optimized success rates.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Beautiful Reading</h3>
            <p className="text-gray-600">Clean, formatted articles with optimized typography and no distractions.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Specialized Handling</h3>
            <p className="text-gray-600">Custom extraction methods for NY Times, WSJ, Bloomberg, and other challenging sites.</p>
          </div>
        </div>
      </div>
    </section>
  );
}