// Error handling and recovery for trending articles system

export class TrendingErrorHandler {
  private static errorCounts = new Map<string, number>();
  private static lastErrors = new Map<string, string>();
  
  static handleAPIError(source: string, error: any): {
    shouldRetry: boolean;
    backoffDelay: number;
    errorMessage: string;
  } {
    const errorMessage = error.message || 'Unknown error';
    const currentCount = this.errorCounts.get(source) || 0;
    
    // Increment error count
    this.errorCounts.set(source, currentCount + 1);
    this.lastErrors.set(source, errorMessage);
    
    // Determine retry strategy based on error count and type
    const shouldRetry = currentCount < 3 && !this.isPermanentError(error);
    const backoffDelay = Math.min(30000, Math.pow(2, currentCount) * 1000); // Exponential backoff, max 30s
    
    console.error(`[${source}] Error #${currentCount + 1}: ${errorMessage}${shouldRetry ? ` (will retry in ${backoffDelay}ms)` : ' (giving up)'}`);
    
    return {
      shouldRetry,
      backoffDelay,
      errorMessage
    };
  }
  
  static resetErrorCount(source: string): void {
    this.errorCounts.delete(source);
    this.lastErrors.delete(source);
    console.log(`[${source}] Error count reset - back to healthy state`);
  }
  
  static getErrorStatus(): Record<string, { count: number; lastError: string }> {
    const status: Record<string, { count: number; lastError: string }> = {};
    
    for (const [source, count] of this.errorCounts.entries()) {
      status[source] = {
        count,
        lastError: this.lastErrors.get(source) || 'Unknown error'
      };
    }
    
    return status;
  }
  
  private static isPermanentError(error: any): boolean {
    const message = error.message?.toLowerCase() || '';
    const status = error.status || 0;
    
    // HTTP status codes that indicate permanent failures
    const permanentStatusCodes = [401, 403, 404, 410];
    if (permanentStatusCodes.includes(status)) {
      return true;
    }
    
    // Error messages that indicate permanent issues
    const permanentErrors = [
      'api key invalid',
      'unauthorized',
      'forbidden',
      'not found',
      'rate limit exceeded',
      'quota exceeded'
    ];
    
    return permanentErrors.some(permanent => message.includes(permanent));
  }
  
  static createFallbackArticle(source: string, category: string): any {
    return {
      id: `fallback_${source}_${Date.now()}`,
      title: `${category} content temporarily unavailable`,
      url: source === 'reddit' ? `https://reddit.com/r/${category.toLowerCase()}` : 'https://news.google.com',
      domain: source === 'reddit' ? 'reddit.com' : 'news.google.com',
      source: source === 'reddit' ? `r/${category.toLowerCase()}` : 'Google News',
      category,
      score: 0,
      comments: 0,
      author: 'System',
      publishedAt: new Date(),
      trending: false,
      hotness: 0,
      excerpt: `${category} articles are temporarily unavailable. We'll restore them as soon as possible.`
    };
  }
}