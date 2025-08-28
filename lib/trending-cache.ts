// Caching system for trending articles with 1-hour TTL
import { TrendingArticle } from './reddit-api';

interface CacheEntry {
  data: TrendingArticle[];
  timestamp: number;
  source: string;
  error?: string;
}

interface CacheState {
  reddit: CacheEntry | null;
  combined: CacheEntry | null;
  lastUpdate: number;
}

class TrendingCacheManager {
  private static instance: TrendingCacheManager;
  private cache: CacheState = {
    reddit: null,
    combined: null,
    lastUpdate: 0
  };
  
  private readonly CACHE_TTL = 60 * 60 * 1000; // 1 hour in milliseconds

  static getInstance(): TrendingCacheManager {
    if (!TrendingCacheManager.instance) {
      TrendingCacheManager.instance = new TrendingCacheManager();
    }
    return TrendingCacheManager.instance;
  }

  private isExpired(entry: CacheEntry | null): boolean {
    if (!entry) return true;
    return Date.now() - entry.timestamp > this.CACHE_TTL;
  }

  private shouldUpdateOnHour(): boolean {
    const now = new Date();
    const lastUpdate = new Date(this.cache.lastUpdate);
    
    // Update if it's been more than an hour OR if we've crossed an hour boundary
    const hoursSinceUpdate = (now.getTime() - lastUpdate.getTime()) / (1000 * 60 * 60);
    const crossedHourBoundary = now.getHours() !== lastUpdate.getHours();
    
    return hoursSinceUpdate >= 1 || crossedHourBoundary;
  }

  setCacheEntry(source: 'reddit' | 'combined', data: TrendingArticle[], error?: string): void {
    const entry: CacheEntry = {
      data,
      timestamp: Date.now(),
      source,
      error
    };
    
    this.cache[source] = entry;
    this.cache.lastUpdate = Date.now();
    
    console.log(`Cache updated for ${source}: ${data.length} articles${error ? ` with error: ${error}` : ''}`);
  }

  getCacheEntry(source: 'reddit' | 'combined'): CacheEntry | null {
    return this.cache[source];
  }

  isValid(source: 'reddit' | 'combined'): boolean {
    const entry = this.cache[source];
    return entry !== null && !this.isExpired(entry);
  }

  shouldRefresh(): boolean {
    return this.shouldUpdateOnHour() || 
           this.isExpired(this.cache.reddit);
  }

  getFallbackData(source: 'reddit' | 'combined'): TrendingArticle[] {
    const entry = this.cache[source];
    if (entry && entry.data) {
      console.log(`Using fallback data for ${source} (${entry.data.length} articles from ${new Date(entry.timestamp).toLocaleString()})`);
      return entry.data;
    }
    return [];
  }

  getStatus(): {
    reddit: { valid: boolean; age: number; count: number };
    combined: { valid: boolean; age: number; count: number };
    lastUpdate: string;
    shouldRefresh: boolean;
  } {
    const getEntryStatus = (entry: CacheEntry | null) => ({
      valid: entry !== null && !this.isExpired(entry),
      age: entry ? Math.round((Date.now() - entry.timestamp) / (1000 * 60)) : 0, // Age in minutes
      count: entry?.data?.length || 0
    });

    return {
      reddit: getEntryStatus(this.cache.reddit),
      combined: getEntryStatus(this.cache.combined),
      lastUpdate: new Date(this.cache.lastUpdate).toLocaleString(),
      shouldRefresh: this.shouldRefresh()
    };
  }

  clearCache(): void {
    this.cache = {
      reddit: null,
      combined: null,
      lastUpdate: 0
    };
    console.log('Cache cleared');
  }
}

export const trendingCache = TrendingCacheManager.getInstance();