'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Clock, Users, ExternalLink, Flame, Eye, ArrowUp, Globe, Zap, MessageCircle, DollarSign, Microscope, Vote, Building, Brain, Newspaper } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils'; 
import { TrendingArticle } from '@/lib/reddit-api';
import { errorHandler } from '@/utils/error-handler';
import { GracefulDegradation } from '@/components/graceful-degradation';
import { TrendingArticlesFallback } from '@/components/error-fallbacks';

// Image optimization helper functions
function getOptimizedImageUrl(originalUrl: string): string {
  try {
    // If it's already a Pexels URL with parameters, return as-is
    if (originalUrl.includes('pexels.com') && originalUrl.includes('auto=compress')) {
      return originalUrl;
    }
    
    // For other URLs, try to add optimization parameters
    try {
      const url = new URL(originalUrl);
      
      // For Pexels images, add optimization parameters
      if (url.hostname.includes('pexels.com')) {
        url.searchParams.set('auto', 'compress');
        url.searchParams.set('cs', 'tinysrgb');
        url.searchParams.set('w', '200');
        url.searchParams.set('h', '200');
        url.searchParams.set('fit', 'crop');
        return url.toString();
      }
      
      // For other sources, return as-is to avoid breaking URLs
      return originalUrl;
    } catch {
      return originalUrl;
    }
  } catch {
    // If URL parsing fails, return original
    return originalUrl;
  }
}

function getPlaceholderImage(category: string): string {
  // Return a data URL for a simple colored placeholder based on category
  const colors = {
    'News': '#3B82F6',
    'Technology': '#8B5CF6', 
    'Finance': '#10B981',
    'Science': '#F59E0B',
    'Politics': '#EF4444',
    'Business': '#6366F1',
    'Psychology': '#EC4899'
  };
  
  const color = colors[category as keyof typeof colors] || '#6B7280';
  
  // Create a simple SVG placeholder
  const svg = `
    <svg width="96" height="96" xmlns="http://www.w3.org/2000/svg">
      <rect width="96" height="96" fill="${color}" opacity="0.1"/>
      <circle cx="48" cy="48" r="20" fill="${color}" opacity="0.3"/>
      <text x="48" y="53" text-anchor="middle" fill="${color}" font-size="12" font-family="Arial">${category.charAt(0)}</text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

function getCategoryIcon(category: string) {
  const iconProps = { className: "w-8 h-8 text-gray-500" };
  
  switch (category) {
    case 'News': return <Newspaper {...iconProps} className="w-8 h-8 text-blue-500" />;
    case 'Technology': return <TrendingUp {...iconProps} className="w-8 h-8 text-purple-500" />;
    case 'Finance': return <DollarSign {...iconProps} className="w-8 h-8 text-green-500" />;
    case 'Science': return <Microscope {...iconProps} className="w-8 h-8 text-yellow-500" />;
    case 'Politics': return <Vote {...iconProps} className="w-8 h-8 text-red-500" />;
    case 'Business': return <Building {...iconProps} className="w-8 h-8 text-indigo-500" />;
    case 'Psychology': return <Brain {...iconProps} className="w-8 h-8 text-pink-500" />;
    default: return <Globe {...iconProps} />;
  }
}

export function TrendingArticlesWidget() {
  const [articles, setArticles] = useState<TrendingArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isMounted, setIsMounted] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dataSource, setDataSource] = useState<string>('cache');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
    loadTrendingArticles();
    
    // Set up auto-refresh every hour
    const interval = setInterval(() => {
      const now = new Date();
      // Refresh on the hour (when minutes = 0) or if data is more than 1 hour old
      if (now.getMinutes() < 5 || (lastUpdate && Date.now() - lastUpdate.getTime() > 60 * 60 * 1000)) {
        loadTrendingArticles();
      }
    }, 5 * 60 * 1000); // Check every 5 minutes

    return () => clearInterval(interval);
  }, []);

  const loadTrendingArticles = useCallback(async () => {
    if (isRefreshing) return; // Prevent multiple simultaneous requests
    
    try {
      setIsLoading(true);
      setIsRefreshing(true);
      setErrorMessage(null);
      
      console.log('Fetching trending articles from Reddit...');
      
      const response = await fetch('/api/trending/reddit', {
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      
      const data = await response.json();
      
      if (data.success && data.articles) {
        setArticles(data.articles);
        setLastUpdate(new Date());
        setDataSource(data.cached ? 'cache' : 'live');
        
        if (data.error) {
          setErrorMessage(data.error);
        }
        
        console.log(`Loaded ${data.articles.length} trending articles from ${data.source}${data.stats?.articlesWithImages ? ` (${data.stats.articlesWithImages} with images)` : ''}`);
      } else {
        throw new Error(data.error || 'Failed to load trending articles');
      }
    } catch (apiError: any) {
      // Handle error through centralized error handler
      const standardError = errorHandler.handleError(apiError, {
        action: 'load_trending',
        component: 'TrendingArticlesWidget'
      }, false);
      
      setErrorMessage(standardError.message);
      
      // If we have no articles, set some fallback data
      if (articles.length === 0) {
        setArticles([
          {
            id: 'fallback_1',
            title: 'Trending content temporarily unavailable',
            url: 'https://reddit.com/r/worldnews',
            domain: 'reddit.com',
            source: 'r/worldnews',
            category: 'News',
            score: 0,
            comments: 0,
            author: 'System',
            publishedAt: new Date(),
            trending: false,
            hotness: 0
          }
        ]);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [isRefreshing, articles.length]);

  const manualRefresh = () => {
    loadTrendingArticles();
  };

  const getTimeSinceUpdate = (): string => {
    if (!lastUpdate) return 'Never';
    return formatDistanceToNow(lastUpdate, { addSuffix: true });
  };

  if (!isMounted) {
    return null;
  }

  const categories = ['All', 'Technology', 'Finance', 'Science', 'Politics', 'Business', 'Psychology'];
  
  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleUnlockArticle = (article: TrendingArticle) => {
    // Track the click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'trending_article_click', {
        'event_category': 'engagement',
        'event_label': article.domain,
        'custom_parameter_1': article.url
      });
    }

    // Navigate to unlock the article
    const encodedUrl = encodeURIComponent(article.url);
    window.location.href = `/?article=${encodedUrl}`;
  };

  if (isLoading && articles.length === 0) {
    return (
      <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-32 h-6 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-2">
              <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-3/4 h-3 bg-gray-200 rounded animate-pulse"></div>
              <div className="flex gap-2">
                <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <GracefulDegradation
      fallback={<TrendingArticlesFallback />}
      errorMessage="Trending articles are temporarily unavailable"
      retryAction={manualRefresh}
    >
      <div className="trending-container bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6" style={{ backgroundColor: '#FFF5E6' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="trendingTitle text-2xl font-bold text-gray-900" style={{ textAlign: 'left', marginLeft: 0, paddingLeft: 0 }}>Trending Now</h3>
            <p className="text-sm text-gray-600">
              Articles being unlocked right now
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 live-indicator">
          <Zap className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-medium text-orange-600">Live Updates</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-tabs flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={cn("category-tab",
              "text-sm px-4 py-2 rounded-full transition-all",
              selectedCategory === category 
                ? "bg-orange-500 hover:bg-orange-600 text-white shadow-md active" 
                : "bg-white text-gray-600 hover:text-orange-600 hover:border-orange-300 border-gray-200"
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filteredArticles.slice(0, 5).map((article, index) => (
          <div
            key={article.id}
            className={`articleCard article-card-enter bg-white rounded-xl p-4 cursor-pointer`}
            style={{ 
              border: '1px solid #FF6B35',
              backgroundColor: '#FFFFFF',
              animationDelay: `${index * 75}ms`
            }}
            onClick={() => handleUnlockArticle(article)}
            tabIndex={0}
            role="button"
            aria-label={`Read article: ${article.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleUnlockArticle(article);
              }
            }}
          >
            <div className="flex gap-4">
              {/* Article Image */}
              <div className="flex-shrink-0 w-24 h-24">
                {article.imageUrl ? (
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 relative group">
                    <img 
                      src={getOptimizedImageUrl(article.imageUrl)} 
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      loading="lazy"
                      style={{ 
                        filter: 'none',
                        imageRendering: 'crisp-edges'
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        // Try fallback image first, then placeholder
                        if (!target.src.includes('pexels.com')) {
                          target.src = getPlaceholderImage(article.category);
                        } else {
                          // If even the fallback fails, hide the image container
                          const container = target.closest('.w-24.h-24') as HTMLElement;
                          if (container) {
                            container.style.display = 'none';
                          }
                        }
                        target.onerror = null; // Prevent infinite loop
                      }}
                    />
                    {/* Loading overlay */}
                    <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg opacity-0 transition-opacity duration-300" />
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center border border-gray-200">
                    {getCategoryIcon(article.category)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0" style={{ marginRight: '20px' }}>
                {/* Header */}
                <div className="flex items-start justify-between gap-2" style={{ marginBottom: '8px' }}>
                  <div className="flex items-center" style={{ gap: '8px' }}>
                    <span className="text-lg font-bold text-orange-500">#{index + 1}</span>
                    {article.trending && (
                      <Badge className="hot-badge bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
                        <Flame className="w-3 h-3 mr-1" />
                        HOT
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs px-2 py-1 rounded-full">
                      {article.category}
                    </Badge>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <Button
                      onClick={() => handleUnlockArticle(article)}
                      size="sm" 
                      className="unlock-button bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 text-xs rounded-full"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Unlock
                    </Button>
                  </div>
                </div>

                {/* Title */}
                <h4 className="articleTitle font-bold text-lg leading-tight mb-2 text-left" style={{ color: '#333333' }}>
                  {article.title}
                </h4>

                {/* Description */}
                <p className="text-sm mb-3 text-left line-clamp-2" style={{ color: '#666666' }}>
                  {article.excerpt}
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-3 text-xs" style={{ color: '#666666' }}>
                  <div className="flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    <span>{article.domain}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{article.score.toLocaleString()} unlocks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{Math.floor(Math.random() * 1000) + 100} views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDistanceToNow(article.publishedAt, { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Status */}
      <div className="mt-6 pt-4 border-t border-orange-200">
        <div className="flex items-center justify-between text-sm">
          <div style={{ color: '#666666' }}>
            {errorMessage && (
              <span className="text-orange-600">{errorMessage}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div style={{ color: '#666666' }}>
              Last updated {getTimeSinceUpdate()}
            </div>
            <span className="text-gray-400">•</span>
            <button
              onClick={manualRefresh}
              disabled={isRefreshing}
              className="text-orange-600 hover:text-orange-700 text-sm underline disabled:opacity-50"
            >
              {isRefreshing ? 'Refreshing...' : 'Refresh Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
    </GracefulDegradation>
  );
}