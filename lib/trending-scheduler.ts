// Background scheduler for trending articles refresh
// This would ideally run as a separate service or cron job in production

import { RedditAPI } from './reddit-api';
import { trendingCache } from './trending-cache';

export class TrendingScheduler {
  private static instance: TrendingScheduler;
  private isRunning = false;
  private refreshInterval: NodeJS.Timeout | null = null;

  static getInstance(): TrendingScheduler {
    if (!TrendingScheduler.instance) {
      TrendingScheduler.instance = new TrendingScheduler();
    }
    return TrendingScheduler.instance;
  }

  start(): void {
    if (this.isRunning) {
      console.log('Trending scheduler is already running');
      return;
    }

    this.isRunning = true;
    console.log('Starting trending articles scheduler...');

    // Calculate time until next hour
    const now = new Date();
    const nextHour = new Date(now);
    nextHour.setHours(now.getHours() + 1, 0, 0, 0);
    const timeUntilNextHour = nextHour.getTime() - now.getTime();

    // Schedule first refresh at the next hour, then every hour
    setTimeout(() => {
      this.refreshTrendingData();
      
      // Set up hourly interval
      this.refreshInterval = setInterval(() => {
        this.refreshTrendingData();
      }, 60 * 60 * 1000); // Every hour
      
    }, timeUntilNextHour);

    console.log(`Next trending refresh scheduled for ${nextHour.toLocaleString()}`);
  }

  stop(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
    this.isRunning = false;
    console.log('Trending scheduler stopped');
  }

  async refreshTrendingData(): Promise<void> {
    console.log(`Starting scheduled refresh at ${new Date().toLocaleString()}`);
    
    try {
      const reddit = RedditAPI.getInstance();
      
      // Fetch from Reddit
      const results = await Promise.allSettled([
        reddit.fetchAllSubreddits()
      ]);
      
      // Process Reddit results
      if (results[0].status === 'fulfilled') {
        trendingCache.setCacheEntry('reddit', results[0].value);
        console.log(`✓ Reddit: ${results[0].value.length} articles cached`);
      } else {
        console.error(`✗ Reddit failed: ${results[0].reason.message}`);
        trendingCache.setCacheEntry('reddit', [], results[0].reason.message);
      }
      
      // Create combined cache
      const redditArticles = results[0].status === 'fulfilled' ? results[0].value : [];
      
      const combinedArticles = this.combineAndRankArticles(redditArticles);
      trendingCache.setCacheEntry('combined', combinedArticles);
      
      console.log(`✓ Combined: ${combinedArticles.length} articles cached`);
      console.log(`Scheduled refresh completed at ${new Date().toLocaleString()}`);
      
    } catch (error: any) {
      console.error('Scheduled refresh failed:', error.message);
    }
  }

  private combineAndRankArticles(redditArticles: any[]): any[] {
    const combined = [...redditArticles];
    
    // Remove duplicates and rank by hotness
    const uniqueArticles = combined.filter((article, index, array) => {
      const isDuplicate = array.findIndex(other => 
        other.url === article.url || 
        (other.title.toLowerCase().replace(/[^\w\s]/g, '').trim() === 
         article.title.toLowerCase().replace(/[^\w\s]/g, '').trim())
      ) < index;
      
      return !isDuplicate;
    });
    
    return uniqueArticles
      .sort((a, b) => {
        if (a.trending && !b.trending) return -1;
        if (!a.trending && b.trending) return 1;
        return b.hotness - a.hotness;
      })
      .slice(0, 20);
  }

  getStatus(): {
    isRunning: boolean;
    nextRefresh: string | null;
    lastRefresh: string;
  } {
    const now = new Date();
    const nextHour = new Date(now);
    nextHour.setHours(now.getHours() + 1, 0, 0, 0);
    
    return {
      isRunning: this.isRunning,
      nextRefresh: this.isRunning ? nextHour.toISOString() : null,
      lastRefresh: new Date(trendingCache.getCacheStatus().lastUpdate || 0).toISOString()
    };
  }
}

export const trendingScheduler = TrendingScheduler.getInstance();

// Auto-start scheduler in production
if (process.env.NODE_ENV === 'production') {
  // Start with a small delay to allow app initialization
  setTimeout(() => {
    trendingScheduler.start();
  }, 5000);
}