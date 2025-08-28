'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Share2, Clock, Calendar, User, Bookmark, Eye, AlertCircle, RefreshCw, Type, Minus, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ShareDropdown } from '@/components/share-dropdown';
import { Footer } from '@/components/footer';
import { isWebContainer } from '@/utils/environment';
import { ArticleStructuredData } from '@/components/seo/structured-data';
import dynamic from 'next/dynamic';
import { errorHandler } from '@/utils/error-handler';
import { api } from '@/utils/api-client';
import { GracefulDegradation } from '@/components/graceful-degradation';
import { AsyncState } from '@/components/graceful-degradation';
import ArticleErrorPage from './error-page';

// AdSense Components - dynamically imported to prevent hydration errors
const InContentAd = dynamic(() => import('@/components/adsense/in-content-ad').then(mod => ({ default: mod.InContentAd })), {
  ssr: false
});

const StickySidebarAd = dynamic(() => import('@/components/adsense/sticky-sidebar-ad').then(mod => ({ default: mod.StickySidebarAd })), {
  ssr: false
});

const MobileStickyAd = dynamic(() => import('@/components/adsense/mobile-sticky-ad').then(mod => ({ default: mod.MobileStickyAd })), {
  ssr: false
});

import { FooterAd } from '@/components/adsense/footer-ad';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';

interface ArticleData {
  title: string;
  content: string;
  author?: string;
  publishDate?: string;
  readingTime?: number;
  domain: string;
  originalUrl: string;
  excerpt?: string;
  imageUrl?: string;
  extractionMethod?: string;
  confidence?: number;
  isPartial?: boolean;
}

interface FallbackOption {
  service: string;
  url: string;
  description: string;
}

interface PartialContentWarning {
  message: string;
  showExternalOption: boolean;
  externalUrl: string;
}

// Smart content formatting function
function formatExtractedContent(rawContent: string): string {
  // If content is already HTML, extract text and reformat
  const textContent = rawContent.replace(/<[^>]*>/g, ' ').trim();
  
  // Fix common extraction issues
  let formatted = textContent
    // Fix sentences that run together
    .replace(/([.!?])([A-Z])/g, '$1\n\n$2')
    // Fix missing spaces after periods
    .replace(/\.([A-Za-z])/g, '. $1')
    // Remove excessive whitespace
    .replace(/\s+/g, ' ')
    // Ensure proper paragraph breaks at sentence endings
    .replace(/\. ([A-Z][a-z])/g, '.\n\n$1')
    .trim();
  
  // Split into sentences and regroup into paragraphs
  const sentences = formatted.split(/(?<=[.!?])\s+/);
  const paragraphs: string[] = [];
  let currentParagraph = '';
  
  sentences.forEach((sentence, index) => {
    if (!sentence.trim()) return;
    
    currentParagraph += sentence.trim() + ' ';
    
    // Create new paragraph every 3-4 sentences for better readability
    // Or if the sentence is very long (likely a paragraph break)
    if ((index + 1) % 3 === 0 || 
        sentence.length > 200 || 
        index === sentences.length - 1) {
      if (currentParagraph.trim()) {
        paragraphs.push(currentParagraph.trim());
        currentParagraph = '';
      }
    }
  });
  
  return paragraphs.filter(p => p.length > 20).join('\n\n');
}

// Partial Content Warning Component
function PartialContentWarning({ 
  wordCount, 
  externalUrl, 
  extractionMethod 
}: { 
  wordCount: number; 
  externalUrl: string; 
  extractionMethod: string; 
}) {
  return (
    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-medium text-amber-800 mb-1">Partial Content Detected</h4>
          <p className="text-sm text-amber-700 mb-3">
            Only {wordCount} words were extracted via {extractionMethod}. 
            The full article may contain additional content.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="text-amber-700 border-amber-300 hover:bg-amber-100"
            onClick={() => window.open(externalUrl, '_blank')}
          >
            <ExternalLink className="w-3 h-3 mr-1" />
            View Full Article
          </Button>
        </div>
      </div>
    </div>
  );
}

// Helper function for default fallback options
function getDefaultFallbackOptions(url: string): FallbackOption[] {
  return [
    {
      service: 'RemovePaywall',
      url: `https://www.removepaywall.com/${url.replace(/^https?:\/\//, '')}`,
      description: 'Most reliable for news sites'
    },
    {
      service: 'Archive.is',
      url: `https://archive.is/?run=1&url=${encodeURIComponent(url)}`,
      description: 'May require CAPTCHA but very reliable'
    },
    {
      service: '12ft Ladder',
      url: `https://12ft.io/${url}`,
      description: 'Quick bypass for many sites'
    }
  ];
}

export default function ArticleReaderPage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<ArticleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shareDropdownOpen, setShareDropdownOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [fallbackOptions, setFallbackOptions] = useState<FallbackOption[]>([]);
  const [extractionDetails, setExtractionDetails] = useState<any>(null);
  const [warning, setWarning] = useState<PartialContentWarning | null>(null);
  const [responseTime, setResponseTime] = useState<number | undefined>(undefined);
  
  // Reading preferences
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.7);
  const [viewMode, setViewMode] = useState<'comfortable' | 'compact' | 'magazine'>('comfortable');

  useEffect(() => {
    const articleId = params.id as string;
    if (articleId) {
      loadArticle(articleId);
    }
    
    // Load reading preferences
    const savedFontSize = localStorage.getItem('reader_font_size');
    const savedLineHeight = localStorage.getItem('reader_line_height');
    const savedViewMode = localStorage.getItem('reader_view_mode');
    
    if (savedFontSize) setFontSize(parseInt(savedFontSize));
    if (savedLineHeight) setLineHeight(parseFloat(savedLineHeight));
    if (savedViewMode) setViewMode(savedViewMode as any);
  }, [params.id]);

  const loadArticle = async (articleId: string, isRetry: boolean = false) => {
    setLoading(true);
    if (!isRetry) {
      setError(null);
      setFallbackOptions([]);
      setWarning(null);
    }
    
    // Decode the article URL from the ID - declare outside try block
    const decodedUrl = decodeURIComponent(articleId);
    
    try {
      // Check for cached content first (prioritize keeping users on our site)
      const cachedContent = sessionStorage.getItem(`article_content_${decodedUrl}`);
      
      if (cachedContent && !isRetry) {
        const parsed = JSON.parse(cachedContent);
        
        // More intelligent validation for cached content
        if (isValidContent(parsed.content, parsed.confidence, parsed.extractionMethod)) {
          setArticle(parsed);
          
          // Track view
          const views = parseInt(localStorage.getItem(`views_${articleId}`) || '0') + 1;
          localStorage.setItem(`views_${articleId}`, views.toString());
          setViewCount(views);
          
          // Check if bookmarked
          const bookmarks = JSON.parse(localStorage.getItem('bookmarked_articles') || '[]');
          setIsBookmarked(bookmarks.includes(decodedUrl));
          
          setLoading(false);
          return;
        } else {
          // Clear invalid cached content
          sessionStorage.removeItem(`article_content_${decodedUrl}`);
        }
      }
      
      // Try to extract content via API - use master extraction for better results
      const data = await api.post('/api/extract-master', { url: decodedUrl });
      setExtractionDetails(data);
      
      // Capture response time if provided
      if (data.responseTime !== undefined) {
        setResponseTime(data.responseTime);
      }

      if (data.success && data.content) {
        // Intelligent content validation
        const contentLength = data.content.trim().length;
        const wordCount = data.content.trim().split(/\s+/).length;
        
        // More flexible validation criteria
        const validationResult = validateContent(data.content, data.confidence, data.extractionMethod, contentLength, wordCount);
        
        if (validationResult.isValid || validationResult.isPartial) {
          const articleData: ArticleData = {
            title: data.title || 'Article',
            content: data.content,
            author: data.author,
            publishDate: data.date,
            domain: new URL(decodedUrl).hostname.replace('www.', ''),
            originalUrl: decodedUrl,
            extractionMethod: data.extractionMethod,
            confidence: data.confidence,
            isPartial: validationResult.isPartial
          };

          setArticle(articleData);
          
          // Show warning for partial content
          if (validationResult.isPartial) {
            setWarning({
              message: validationResult.reason || 'This article appears to be incomplete. Some content may be missing.',
              showExternalOption: true,
              externalUrl: decodedUrl
            });
          }
          
          // Cache the content for future visits
          sessionStorage.setItem(`article_content_${decodedUrl}`, JSON.stringify(articleData));
          
          // Track view
          const views = parseInt(localStorage.getItem(`views_${articleId}`) || '0') + 1;
          localStorage.setItem(`views_${articleId}`, views.toString());
          setViewCount(views);
          
          // Check if bookmarked
          const bookmarks = JSON.parse(localStorage.getItem('bookmarked_articles') || '[]');
          setIsBookmarked(bookmarks.includes(decodedUrl));
          
          // Track analytics
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'article_view', {
              'event_category': 'engagement',
              'event_label': articleData.domain,
              'custom_parameter_1': decodedUrl
            });
          }
        } else {
          throw new Error(validationResult.reason || 'Content validation failed');
        }
      } else if (data.requiresExternal) {
        // External viewing required
        window.open(data.externalUrl, '_blank');
        setError('This article requires external viewing. Opening in new tab...');
        setFallbackOptions(getDefaultFallbackOptions(decodedUrl));
      } else {
        // Content extraction failed
        const errorMessage = data.error || 'Unable to extract article content for our reader.';
        setError(errorMessage);
        
        // Capture response time from failed API call
        if (data.responseTime !== undefined) {
          setResponseTime(data.responseTime);
        }
        
        // Set fallback options if provided
        if (data.fallbackOptions && data.fallbackOptions.length > 0) {
          setFallbackOptions(data.fallbackOptions.map((option: any) => ({
            service: option.service,
            url: option.url,
            description: option.description
          })));
        } else {
          setFallbackOptions(getDefaultFallbackOptions(decodedUrl));
        }
      }
    } catch (apiError: any) {
      // Handle error through centralized error handler
      const standardError = errorHandler.handleError(apiError, {
        action: 'load_article',
        component: 'ArticleReaderPage',
        url: decodedUrl
      }, false);
      
      setError(standardError.message);
      setResponseTime(undefined); // No response time available for network errors
      
      // Provide generic fallback options
      setFallbackOptions(getDefaultFallbackOptions(decodedUrl));
    } finally {
      setLoading(false);
    }
  };

  // Intelligent content validation function
  function validateContent(content: string, confidence?: number, extractionMethod?: string, contentLength?: number, wordCount?: number): {
    isValid: boolean;
    isPartial: boolean;
    reason?: string;
  } {
    const actualContentLength = contentLength || content.replace(/<[^>]*>/g, '').trim().length;
    const actualWordCount = wordCount || content.trim().split(/\s+/).length;
    
    // Check for obvious invalid content
    const invalidIndicators = [
      'please log in',
      'sign up for a new account',
      'purchase a subscription',
      'subscribe to read',
      'members only',
      'premium content',
      'unlock this article',
      'continue reading with',
      'subscription required',
      'paywall',
      'create an account or log in',
      'subscribe to continue reading',
      'google search',
      'search results',
      'page not found',
      '404',
      'access denied',
      'error',
      'loading',
      'please wait',
      'redirecting'
    ];
    
    const lowerContent = content.toLowerCase();
    const hasInvalidContent = invalidIndicators.some(indicator => 
      lowerContent.includes(indicator)
    );
    
    if (hasInvalidContent) {
      return { isValid: false, isPartial: false, reason: 'Content contains paywall or error indicators' };
    }
    
    // Different validation criteria based on multiple factors
    const isHighConfidence = confidence && confidence >= 80;
    const isTrustedMethod = extractionMethod && ['RemovePaywall', 'InternalExtraction', 'Archive.is'].includes(extractionMethod);
    
    // Very flexible criteria for valid content
    if (actualContentLength >= 100 || actualWordCount >= 30) {
      // Content has reasonable length
      if (actualContentLength >= 300 || actualWordCount >= 100 || isHighConfidence) {
        return { isValid: true, isPartial: false };
      } else {
        // Short but potentially valid content (breaking news, etc.)
        return { 
          isValid: true, 
          isPartial: true, 
          reason: 'Short article detected - may be breaking news or summary' 
        };
      }
    }
    
    // Very short content - check if it's from a trusted source
    if (isTrustedMethod && actualWordCount >= 15) {
      return { 
        isValid: true, 
        isPartial: true, 
        reason: 'Very short content from trusted extraction method' 
      };
    }
    
    // Content too short to be meaningful
    return { 
      isValid: false, 
      isPartial: false, 
      reason: 'Content too short to be a meaningful article' 
    };
  }

  // Legacy validation function for backward compatibility
  function isValidContent(content: string, confidence?: number, extractionMethod?: string): boolean {
    const validation = validateContent(content, confidence, extractionMethod);
    return validation.isValid;
  }

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    const articleId = params.id as string;
    loadArticle(articleId, true);
  };

  const handleOpenFallback = (fallbackUrl: string) => {
    window.open(fallbackUrl, '_blank');
  };

  const toggleBookmark = () => {
    if (!article) return;
    
    const bookmarks = JSON.parse(localStorage.getItem('bookmarked_articles') || '[]');
    const isCurrentlyBookmarked = bookmarks.includes(article.originalUrl);
    
    if (isCurrentlyBookmarked) {
      const updated = bookmarks.filter((url: string) => url !== article.originalUrl);
      localStorage.setItem('bookmarked_articles', JSON.stringify(updated));
      setIsBookmarked(false);
    } else {
      bookmarks.push(article.originalUrl);
      localStorage.setItem('bookmarked_articles', JSON.stringify(bookmarks));
      setIsBookmarked(true);
    }
  };

  const handleShare = () => {
    setShareDropdownOpen(!shareDropdownOpen);
  };

  const adjustFontSize = (delta: number) => {
    const newSize = Math.max(14, Math.min(24, fontSize + delta));
    setFontSize(newSize);
    localStorage.setItem('reader_font_size', newSize.toString());
  };

  const adjustLineHeight = (delta: number) => {
    const newHeight = Math.max(1.3, Math.min(2.0, lineHeight + delta));
    setLineHeight(newHeight);
    localStorage.setItem('reader_line_height', newHeight.toString());
  };

  const setViewModeAndSave = (mode: 'comfortable' | 'compact' | 'magazine') => {
    setViewMode(mode);
    localStorage.setItem('reader_view_mode', mode);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article content...</p>
          <p className="text-sm text-gray-500 mt-2">Extracting for beautiful reading experience...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <ArticleErrorPage
        url={decodeURIComponent(params.id as string)}
        error={error || 'Article not found'}
        retryCount={retryCount}
        responseTime={responseTime}
        onRetry={handleRetry}
      />
    );
  }

  // Format the content for better readability
  const formattedContent = formatExtractedContent(article.content);
  const wordCount = formattedContent.split(/\s+/).length;

  return (
    <div className="min-h-screen bg-white">
      {/* Article Structured Data for Rich Snippets */}
      <GracefulDegradation
        fallback={null}
        errorMessage="Article metadata unavailable"
      >
        <ArticleStructuredData article={article} />
      </GracefulDegradation>
      
      {/* Sticky Sidebar Ad - Desktop Only */}
      <GracefulDegradation fallback={null}>
        <StickySidebarAd adSlot={ADSENSE_CONFIG.adSlots.sidebarSticky} />
      </GracefulDegradation>
      
      {/* Mobile Sticky Ad */}
      <GracefulDegradation fallback={null}>
        <MobileStickyAd adSlot={ADSENSE_CONFIG.adSlots.mobileSticky} />
      </GracefulDegradation>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Search
          </Button>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleBookmark}
              className={isBookmarked ? "text-yellow-600 border-yellow-300" : "text-gray-600"}
            >
              <Bookmark className={`w-4 h-4 mr-1 ${isBookmarked ? 'fill-current' : ''}`} />
              {isBookmarked ? 'Saved' : 'Save'}
            </Button>
            
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="text-blue-600 border-blue-300"
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
              
              {shareDropdownOpen && (
                <ShareDropdown
                  articleUrl={article.originalUrl}
                  onClose={() => setShareDropdownOpen(false)}
                />
              )}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(article.originalUrl, '_blank')}
              className="text-gray-600"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              Original
            </Button>
          </div>
        </div>

        {/* Success Message - We kept the user on our site! */}
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-green-600 font-bold text-sm">✓</span>
            </div>
            <div>
              <p className="text-green-800 font-medium">Article successfully extracted!</p>
              <div className="flex items-center gap-4 text-sm text-green-700 mt-1">
                <span>Enjoy reading in our optimized format with no distractions.</span>
                {article.extractionMethod && (
                  <Badge variant="outline" className="text-green-600 border-green-300">
                    via {article.extractionMethod}
                  </Badge>
                )}
                {article.confidence && (
                  <Badge variant="outline" className="text-blue-600 border-blue-300">
                    {article.confidence}% confidence
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Partial Content Warning */}
        {article.isPartial && (
          <PartialContentWarning
            wordCount={wordCount}
            externalUrl={article.originalUrl}
            extractionMethod={article.extractionMethod || 'Unknown'}
          />
        )}

        {/* Reading Controls */}
        <Card className="p-4 mb-6 bg-gray-50">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* View Mode Controls */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">View:</label>
              <div className="flex gap-1">
                {(['compact', 'comfortable', 'magazine'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewModeAndSave(mode)}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === mode 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Size:</label>
                <button
                  onClick={() => adjustFontSize(-1)}
                  className="w-8 h-8 rounded bg-white hover:bg-gray-100 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium w-8 text-center">{fontSize}</span>
                <button
                  onClick={() => adjustFontSize(1)}
                  className="w-8 h-8 rounded bg-white hover:bg-gray-100 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Spacing:</label>
                <button
                  onClick={() => adjustLineHeight(-0.1)}
                  className="w-8 h-8 rounded bg-white hover:bg-gray-100 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium w-8 text-center">{lineHeight.toFixed(1)}</span>
                <button
                  onClick={() => adjustLineHeight(0.1)}
                  className="w-8 h-8 rounded bg-white hover:bg-gray-100 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline" className="text-blue-600 border-blue-300">
              {article.domain}
            </Badge>
            {viewCount > 1 && (
              <div className="flex items-center text-sm text-gray-500">
                <Eye className="w-3 h-3 mr-1" />
                {viewCount} views
              </div>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            {article.title}
          </h1>
          
          {article.excerpt && (
            <p className="text-xl text-gray-600 leading-relaxed mb-6 article-preview">
              {article.excerpt}
            </p>
          )}
          
          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 border-b border-gray-200 pb-6">
            {article.author && (
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                <span>{article.author}</span>
              </div>
            )}
            
            {article.publishDate && (
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{formatDistanceToNow(new Date(article.publishDate), { addSuffix: true })}</span>
              </div>
            )}
            
            {article.readingTime && (
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{article.readingTime} min read</span>
              </div>
            )}
          </div>
        </header>

        {/* Hero Image */}
        {article.imageUrl && (
          <div className="mb-8">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        )}

        {/* Top Article Ad */}
        <InContentAd 
          adSlot={ADSENSE_CONFIG.adSlots.articleTop}
          className="my-8"
          label="Advertisement"
        />

        {/* Article Content with Proper Formatting */}
        <article className={`
          prose prose-lg max-w-none article-content
          ${viewMode === 'compact' ? 'max-w-2xl' : ''}
          ${viewMode === 'comfortable' ? 'max-w-3xl' : ''}
          ${viewMode === 'magazine' ? 'max-w-4xl columns-2 gap-8' : ''}
        `}>
          <div className="article-reader">
            {formattedContent.split('\n\n').map((paragraph, index) => {
              // Skip empty paragraphs
              if (!paragraph.trim()) return null;
              
              // Check if this is a quote (starts with quotation mark)
              const isQuote = paragraph.trim().startsWith('"') || paragraph.trim().startsWith('"');
              
              // Check if this looks like a subheading (short and ends without period)
              const isSubheading = paragraph.length < 100 && 
                                 !paragraph.endsWith('.') && 
                                 !paragraph.endsWith('!') && 
                                 !paragraph.endsWith('?') &&
                                 paragraph.split(' ').length < 15;
              
              if (isSubheading) {
                return (
                  <h3 
                    key={index} 
                    className="text-2xl font-bold text-gray-900 mt-8 mb-4"
                    style={{
                      fontSize: `${fontSize + 4}px`,
                      lineHeight: lineHeight - 0.2
                    }}
                  >
                    {paragraph.trim()}
                  </h3>
                );
              }
              
              return (
                <p 
                  key={index} 
                  className={`
                    mb-6 
                    leading-relaxed 
                    text-gray-800
                    ${isQuote ? 'pl-6 border-l-4 border-gray-300 italic bg-gray-50 py-4 rounded-r' : ''}
                    ${index === 0 ? 'text-lg font-medium' : ''}
                  `}
                  style={{
                    fontSize: `${fontSize}px`,
                    lineHeight: lineHeight,
                    textAlign: 'justify'
                  }}
                >
                  {paragraph.trim()}
                </p>
              );
            })}
          </div>
        </article>

        {/* Short Content Helper */}
        {wordCount < 150 && (
          <div className="mt-12 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">
              Need the Full Article?
            </h3>
            <p className="text-sm text-blue-800 mb-4">
              This appears to be a summary or partial extract. For the complete article:
            </p>
            <div className="space-y-2">
              <a
                href={`https://www.removepaywall.com/${article.originalUrl.replace(/^https?:\/\//, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-white rounded border hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">Try RemovePaywall</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
              <a
                href={`https://archive.is/?run=1&url=${encodeURIComponent(article.originalUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-white rounded border hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">Try Archive.is</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            </div>
          </div>
        )}

        {/* Mid-Article Ad (after 50% of content) */}
        <InContentAd 
          adSlot={ADSENSE_CONFIG.adSlots.inContentRectangle}
          className="my-12"
          label="Advertisement"
        />

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Originally published on <strong>{article.domain}</strong>
              </p>
              <p className="text-xs text-gray-500">
                Content extracted and formatted for better readability
                {article.extractionMethod && ` via ${article.extractionMethod}`}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="text-blue-600 border-blue-300"
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share Article
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(article.originalUrl, '_blank')}
                className="text-gray-600"
              >
                <ExternalLink className="w-4 h-4 mr-1" />
                View Original
              </Button>
            </div>
          </div>
        </footer>

        {/* Bottom Article Ad */}
        <InContentAd 
          adSlot={ADSENSE_CONFIG.adSlots.articleBottom}
          className="my-12"
          label="Advertisement"
        />

        {/* Related Articles / Call to Action */}
        <Card className="mt-12 p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Want to unlock more articles?
          </h3>
          <p className="text-gray-600 mb-6">
            Use our service to access any paywalled article instantly in our beautiful reader format
          </p>
          <Button
            onClick={() => router.push('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Unlock Another Article
          </Button>
        </Card>
      </div>

      {/* Footer */}
      <Footer />
      
      {/* Footer Ad */}
      <FooterAd 
        adSlot={ADSENSE_CONFIG.adSlots.footerBanner}
        className="mt-8"
      />
    </div>
  );
}