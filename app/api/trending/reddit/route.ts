import { NextRequest, NextResponse } from 'next/server';
import { RedditAPI, TrendingArticle } from '@/lib/reddit-api';
import { trendingCache } from '@/lib/trending-cache';
import { imageExtractor } from '@/lib/image-extractor';

// Rate limiting for API endpoint
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 10; // 10 requests per minute

  const record = rateLimitMap.get(key);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }
  
  if (record.count >= maxRequests) {
    return true;
  }
  
  record.count++;
  return false;
}

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Too many requests. Please wait a minute before trying again.',
          cached: false
        },
        { status: 429 }
      );
    }

    // Check if we have valid cached data
    if (trendingCache.isValid('reddit')) {
      const cachedEntry = trendingCache.getCacheEntry('reddit');
      console.log('Returning cached Reddit data');
      
      return NextResponse.json({
        success: true,
        articles: cachedEntry!.data,
        cached: true,
        cacheAge: Math.round((Date.now() - cachedEntry!.timestamp) / (1000 * 60)), // Age in minutes
        source: 'cache',
        timestamp: new Date().toISOString()
      });
    }

    // Fetch fresh data from Reddit
    console.log('Fetching fresh Reddit data...');
    const reddit = RedditAPI.getInstance();
    
    try {
      const articles = await reddit.fetchAllSubreddits();
      
      // Extract images for articles that don't have them
      const articlesWithImages = await Promise.allSettled(
        articles.map(async (article) => {
          if (!article.imageUrl && article.url) {
            try {
              const imageResult = await imageExtractor.extractImage(article.url);
              if (imageResult.success && imageResult.image) {
                return {
                  ...article,
                  imageUrl: imageResult.image.url
                };
              } else if (imageResult.fallbackImage) {
                return {
                  ...article,
                  imageUrl: imageResult.fallbackImage
                };
              }
            } catch (error) {
              console.error(`Image extraction failed for ${article.url}:`, error);
            }
          }
          return article;
        })
      );
      
      const processedArticles = articlesWithImages
        .filter((result): result is PromiseFulfilledResult<TrendingArticle> => 
          result.status === 'fulfilled'
        )
        .map(result => result.value);
      
      // Cache the successful result
      trendingCache.setCacheEntry('reddit', processedArticles);
      
      console.log(`Successfully fetched ${processedArticles.length} trending articles from Reddit with images`);
      
      return NextResponse.json({
        success: true,
        articles: processedArticles,
        cached: false,
        source: 'reddit_api',
        timestamp: new Date().toISOString(),
        stats: {
          totalArticles: processedArticles.length,
          categories: [...new Set(processedArticles.map(a => a.category))],
          avgHotness: processedArticles.reduce((sum, a) => sum + a.hotness, 0) / processedArticles.length,
          articlesWithImages: processedArticles.filter(a => a.imageUrl).length
        }
      });
      
    } catch (fetchError: any) {
      console.error('Reddit API fetch failed:', fetchError.message);
      
      // Try to return fallback data
      const fallbackData = trendingCache.getFallbackData('reddit');
      
      if (fallbackData.length > 0) {
        // Cache the error but return fallback data
        trendingCache.setCacheEntry('reddit', fallbackData, fetchError.message);
        
        return NextResponse.json({
          success: true,
          articles: fallbackData,
          cached: true,
          source: 'fallback',
          error: 'Reddit API temporarily unavailable, showing cached content',
          timestamp: new Date().toISOString()
        });
      } else {
        // No fallback data available
        return NextResponse.json({
          success: false,
          error: 'Reddit API unavailable and no cached data',
          articles: [],
          cached: false,
          source: 'none',
          timestamp: new Date().toISOString()
        }, { status: 503 });
      }
    }

  } catch (error: any) {
    console.error('Reddit trending API error:', error.message);
    
    return NextResponse.json({
      success: false,
      error: 'Internal server error',
      articles: [],
      cached: false,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

// Optional: Add POST endpoint for manual cache refresh
export async function POST(request: NextRequest) {
  try {
    // Rate limiting for manual refresh
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests' },
        { status: 429 }
      );
    }

    // Force refresh Reddit data
    console.log('Manual refresh requested for Reddit data');
    
    const reddit = RedditAPI.getInstance();
    const articles = await reddit.fetchAllSubreddits();
    
    // Update cache
    trendingCache.setCacheEntry('reddit', articles);
    
    return NextResponse.json({
      success: true,
      message: 'Reddit cache refreshed successfully',
      articles,
      timestamp: new Date().toISOString(),
      stats: {
        totalArticles: articles.length,
        categories: [...new Set(articles.map(a => a.category))]
      }
    });
    
  } catch (error: any) {
    console.error('Manual Reddit refresh failed:', error.message);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}