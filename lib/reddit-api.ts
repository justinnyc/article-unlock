// Reddit API integration using public JSON endpoints
// Note: Reddit's public API doesn't require authentication for read-only access

export interface RedditPost {
  id: string;
  title: string;
  url: string;
  author: string;
  created_utc: number;
  score: number;
  num_comments: number;
  subreddit: string;
  domain: string;
  selftext: string;
  over_18: boolean;
  is_self: boolean;
  permalink: string;
  preview?: {
    images?: Array<{
      source: {
        url: string;
        width: number;
        height: number;
      };
      resolutions: Array<{
        url: string;
        width: number;
        height: number;
      }>;
    }>;
  };
  thumbnail?: string;
}

export interface TrendingArticle {
  id: string;
  title: string;
  url: string;
  domain: string;
  source: string;
  category: string;
  score: number;
  comments: number;
  author: string;
  publishedAt: Date;
  excerpt?: string;
  imageUrl?: string;
  trending: boolean;
  hotness: number;
}

// Updated subreddit mapping to focus on specified categories
const REDDIT_SUBREDDITS = {
  worldnews: 'News',
  news: 'News',
  technology: 'Technology',
  finance: 'Finance',
  science: 'Science',
  politics: 'Politics',
  business: 'Business',
  psychology: 'Psychology'
};

const RATE_LIMIT_DELAY = 1000; // 1 second between requests to respect Reddit's rate limits

export class RedditAPI {
  private static instance: RedditAPI;
  private requestQueue: Promise<any> = Promise.resolve();

  static getInstance(): RedditAPI {
    if (!RedditAPI.instance) {
      RedditAPI.instance = new RedditAPI();
    }
    return RedditAPI.instance;
  }

  private async makeRequest(url: string): Promise<any> {
    // Queue requests to respect rate limits
    return this.requestQueue = this.requestQueue.then(async () => {
      try {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'TrendingArticleBot/1.0 (by Article-Unlocker)',
            'Accept': 'application/json',
          },
          signal: AbortSignal.timeout(10000) // 10 second timeout
        });

        if (!response.ok) {
          throw new Error(`Reddit API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        // Add delay between requests
        await new Promise(resolve => setTimeout(resolve, RATE_LIMIT_DELAY));
        
        return data;
      } catch (error: any) {
        console.error(`Reddit API request failed for ${url}:`, error.message);
        throw error;
      }
    });
  }

  async fetchSubredditPosts(subreddit: string, timeFilter: 'hour' | 'day' = 'day', limit: number = 12): Promise<RedditPost[]> {
    const url = `https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit}&t=${timeFilter}`;
    
    try {
      const data = await this.makeRequest(url);
      
      if (!data.data || !data.data.children) {
        throw new Error('Invalid Reddit API response structure');
      }

      return data.data.children
        .map((item: any) => item.data)
        .filter((post: any) => 
          post.title && 
          post.url && 
          !post.over_18 && // Filter out NSFW content
          !post.stickied && // Filter out pinned posts
          !post.is_self && // Filter out text-only posts - we want links to articles
          post.domain && 
          post.domain !== 'reddit.com' && // Ensure we get external links
          post.domain !== 'i.redd.it' && // Filter out direct image posts
          post.domain !== 'v.redd.it' && // Filter out direct video posts
          post.score > 50 // Only include posts with decent engagement
        )
        .map((post: any): RedditPost => ({
          id: post.id,
          title: post.title,
          url: post.url,
          author: post.author,
          created_utc: post.created_utc,
          score: post.score,
          num_comments: post.num_comments,
          subreddit: post.subreddit,
          domain: post.domain,
          selftext: post.selftext || '',
          over_18: post.over_18,
          is_self: post.is_self,
          permalink: post.permalink,
          preview: post.preview,
          thumbnail: post.thumbnail
        }));
    } catch (error: any) {
      console.error(`Failed to fetch r/${subreddit}:`, error.message);
      throw error;
    }
  }

  async fetchAllSubreddits(): Promise<TrendingArticle[]> {
    const results: TrendingArticle[] = [];
    const errors: string[] = [];

    for (const [subreddit, category] of Object.entries(REDDIT_SUBREDDITS)) {
      try {
        console.log(`Fetching r/${subreddit}...`);
        const posts = await this.fetchSubredditPosts(subreddit, 'day', 15); // Get more posts to ensure variety
        
        const articles: TrendingArticle[] = posts.map(post => {
          const hotness = this.calculateHotness(post);
          
          return {
            id: `reddit_${post.id}`,
            title: post.title,
            url: post.url,
            domain: this.extractDomain(post.url),
            source: `r/${post.subreddit}`,
            category,
            score: post.score,
            comments: post.num_comments,
            author: post.author,
            publishedAt: new Date(post.created_utc * 1000),
            excerpt: this.generateExcerpt(post),
            imageUrl: this.extractImageUrl(post),
            trending: hotness > 70,
            hotness
          };
        });

        results.push(...articles);
        console.log(`Successfully fetched ${articles.length} articles from r/${subreddit}`);
      } catch (error: any) {
        console.error(`Failed to fetch r/${subreddit}:`, error.message);
        errors.push(`r/${subreddit}: ${error.message}`);
      }
    }

    if (results.length === 0 && errors.length > 0) {
      throw new Error(`All Reddit API calls failed: ${errors.join(', ')}`);
    }

    // Sort by hotness score and return diverse selection
    const sortedResults = results.sort((a, b) => b.hotness - a.hotness);
    
    // Ensure we have articles from different categories
    const categoryDistribution: Record<string, TrendingArticle[]> = {};
    
    // Group by category
    sortedResults.forEach(article => {
      if (!categoryDistribution[article.category]) {
        categoryDistribution[article.category] = [];
      }
      categoryDistribution[article.category].push(article);
    });
    
    // Take top articles from each category to ensure diversity
    const balancedResults: TrendingArticle[] = [];
    const maxPerCategory = 5;
    
    Object.values(categoryDistribution).forEach(categoryArticles => {
      balancedResults.push(...categoryArticles.slice(0, maxPerCategory));
    });
    
    return balancedResults.sort((a, b) => b.hotness - a.hotness);
  }

  private extractDomain(url: string): string {
    try {
      // Extract the actual domain from the article URL, not reddit.com
      return new URL(url).hostname.replace('www.', '');
    } catch {
      return 'reddit.com'; // Fallback for invalid URLs
    }
  }

  private extractImageUrl(post: RedditPost): string | undefined {
    // For external articles, we'll extract images from the actual article URL
    // This is handled by the image extraction system
    return undefined; // Will be populated by image extraction
  }

  private generateExcerpt(post: RedditPost): string {
    // Create a description snippet from title and selftext
    if (post.selftext && post.selftext.trim()) {
      return post.selftext.substring(0, 120) + '...';
    }
    
    // For external articles, create a generic excerpt based on category
    const categoryDescriptions: Record<string, string> = {
      'News': 'Breaking news story gaining attention on Reddit',
      'Technology': 'Tech development being discussed by the community',
      'Finance': 'Financial news and market analysis trending now',
      'Science': 'Scientific breakthrough capturing public interest',
      'Politics': 'Political development being widely discussed',
      'Business': 'Business story trending in professional circles',
      'Psychology': 'Psychology research or insight gaining traction'
    };
    
    // Find category from subreddit mapping
    const category = Object.values(REDDIT_SUBREDDITS).find(cat => 
      Object.entries(REDDIT_SUBREDDITS).find(([sub, c]) => 
        post.subreddit.toLowerCase() === sub && c === cat
      )
    );
    
    return categoryDescriptions[category || 'News'] || 'Trending article being discussed on Reddit';
  }

  private calculateHotness(post: RedditPost): number {
    const now = Date.now() / 1000;
    const ageInHours = (now - post.created_utc) / 3600;
    
    // Decay score based on age (posts lose hotness over time)
    const ageDecay = Math.max(0.1, 1 - (ageInHours / 24)); // Decay over 24 hours, minimum 0.1
    
    // Calculate hotness based on score, comments, and age
    const baseScore = Math.log10(Math.max(1, post.score)) * 15;
    const commentBonus = Math.log10(Math.max(1, post.num_comments)) * 8;
    const recentBonus = ageInHours < 2 ? 10 : 0; // Bonus for very recent posts
    
    const hotness = (baseScore + commentBonus + recentBonus) * ageDecay;
    
    return Math.min(100, Math.max(0, hotness));
  }
}