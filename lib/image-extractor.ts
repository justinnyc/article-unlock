// Image extraction utility for trending articles
import { JSDOM } from 'jsdom';

export interface ExtractedImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
  score: number; // Quality score for ranking
  type: 'hero' | 'featured' | 'content' | 'og' | 'twitter' | 'fallback';
}

export interface ImageExtractionResult {
  success: boolean;
  image?: ExtractedImage;
  fallbackImage?: string;
  error?: string;
}

export class ImageExtractor {
  private static instance: ImageExtractor;
  private cache = new Map<string, ImageExtractionResult>();
  private readonly CACHE_TTL = 60 * 60 * 1000; // 1 hour

  static getInstance(): ImageExtractor {
    if (!ImageExtractor.instance) {
      ImageExtractor.instance = new ImageExtractor();
    }
    return ImageExtractor.instance;
  }

  async extractImage(url: string): Promise<ImageExtractionResult> {
    // Check cache first
    const cached = this.cache.get(url);
    if (cached && this.isCacheValid(url)) {
      return cached;
    }

    try {
      const result = await this.performExtraction(url);
      
      // Cache the result
      this.cache.set(url, {
        ...result,
        timestamp: Date.now()
      } as any);
      
      return result;
    } catch (error: any) {
      const fallbackResult = {
        success: false,
        error: error.message,
        fallbackImage: this.getDomainFallbackImage(url)
      };
      
      // Cache failed attempts for a shorter time
      this.cache.set(url, {
        ...fallbackResult,
        timestamp: Date.now() - (this.CACHE_TTL * 0.8) // Expire sooner
      } as any);
      
      return fallbackResult;
    }
  }

  private async performExtraction(url: string): Promise<ImageExtractionResult> {
    const domain = new URL(url).hostname.replace('www.', '');
    
    // Try domain-specific extraction first
    if (this.hasDomainSpecificExtractor(domain)) {
      const result = await this.extractDomainSpecific(url, domain);
      if (result.success) {
        return result;
      }
    }

    // Fallback to generic extraction
    return await this.extractGeneric(url);
  }

  private hasDomainSpecificExtractor(domain: string): boolean {
    const supportedDomains = [
      'nytimes.com', 'washingtonpost.com', 'cnn.com', 'bbc.com',
      'reuters.com', 'apnews.com', 'npr.org', 'theguardian.com',
      'bloomberg.com', 'wsj.com', 'ft.com', 'economist.com',
      'businessinsider.com', 'techcrunch.com', 'wired.com',
      'theatlantic.com', 'newyorker.com', 'medium.com'
    ];
    
    return supportedDomains.some(supported => domain.includes(supported));
  }

  private async extractDomainSpecific(url: string, domain: string): Promise<ImageExtractionResult> {
    const html = await this.fetchHTML(url);
    const dom = new JSDOM(html);
    const document = dom.window.document;

    // Domain-specific selectors
    const selectors = this.getDomainSelectors(domain);
    
    for (const selector of selectors) {
      const images = await this.findImagesBySelector(document, selector, url);
      if (images.length > 0) {
        const bestImage = this.selectBestImage(images);
        if (bestImage && await this.validateImage(bestImage.url)) {
          return {
            success: true,
            image: bestImage
          };
        }
      }
    }

    // If domain-specific extraction fails, try generic
    return await this.extractGeneric(url);
  }

  private async extractGeneric(url: string): Promise<ImageExtractionResult> {
    const html = await this.fetchHTML(url);
    const dom = new JSDOM(html);
    const document = dom.window.document;

    const candidates: ExtractedImage[] = [];

    // 1. Check Open Graph image
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      const imageUrl = this.resolveImageUrl(ogImage.getAttribute('content') || '', url);
      if (imageUrl) {
        candidates.push({
          url: imageUrl,
          alt: document.querySelector('meta[property="og:image:alt"]')?.getAttribute('content') || '',
          score: 90,
          type: 'og'
        });
      }
    }

    // 2. Check Twitter Card image
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) {
      const imageUrl = this.resolveImageUrl(twitterImage.getAttribute('content') || '', url);
      if (imageUrl) {
        candidates.push({
          url: imageUrl,
          alt: document.querySelector('meta[name="twitter:image:alt"]')?.getAttribute('content') || '',
          score: 85,
          type: 'twitter'
        });
      }
    }

    // 3. Look for hero/featured images
    const heroSelectors = [
      'img[class*="hero"]',
      'img[class*="featured"]',
      'img[class*="main"]',
      'img[class*="lead"]',
      '.hero img',
      '.featured img',
      '.main-image img',
      '.lead-image img',
      'article img:first-of-type',
      '.story-image img',
      '.article-image img'
    ];

    for (const selector of heroSelectors) {
      const images = document.querySelectorAll(selector);
      for (const img of Array.from(images)) {
        const imageData = this.extractImageData(img as HTMLImageElement, url);
        if (imageData) {
          candidates.push({
            ...imageData,
            score: 80,
            type: 'hero'
          });
        }
      }
    }

    // 4. Look for content images
    const contentImages = document.querySelectorAll('article img, .content img, .post-content img, main img');
    for (const img of Array.from(contentImages)) {
      const imageData = this.extractImageData(img as HTMLImageElement, url);
      if (imageData) {
        candidates.push({
          ...imageData,
          score: 60,
          type: 'content'
        });
      }
    }

    // 5. Look for any other images
    const allImages = document.querySelectorAll('img');
    for (const img of Array.from(allImages)) {
      const imageData = this.extractImageData(img as HTMLImageElement, url);
      if (imageData && !candidates.some(c => c.url === imageData.url)) {
        candidates.push({
          ...imageData,
          score: 30,
          type: 'fallback'
        });
      }
    }

    // Filter and validate candidates
    const validCandidates = await this.filterValidImages(candidates);
    
    if (validCandidates.length > 0) {
      const bestImage = this.selectBestImage(validCandidates);
      return {
        success: true,
        image: bestImage
      };
    }

    return {
      success: false,
      error: 'No suitable images found',
      fallbackImage: this.getDomainFallbackImage(url)
    };
  }

  private getDomainSelectors(domain: string): string[] {
    const selectorMap: Record<string, string[]> = {
      'nytimes.com': [
        'img[class*="ArticleLeadAsset"]',
        'img[class*="LeadAsset"]',
        '.story-header img',
        'article img:first-of-type'
      ],
      'washingtonpost.com': [
        'img[class*="lead-image"]',
        '.lead-art img',
        '.story-body img:first-of-type'
      ],
      'cnn.com': [
        '.media__image img',
        '.el__storyelement--standard img',
        'img[class*="media"]'
      ],
      'bbc.com': [
        'img[class*="hero"]',
        '.story-body img:first-of-type',
        'img[class*="lead"]'
      ],
      'reuters.com': [
        'img[class*="ArticleMedia"]',
        '.StandardArticleBody_body img:first-of-type'
      ],
      'apnews.com': [
        'img[class*="LeadPhoto"]',
        '.Article img:first-of-type',
        'img[class*="main"]'
      ],
      'theguardian.com': [
        'img[class*="main-media"]',
        '.content__main-column img:first-of-type'
      ],
      'bloomberg.com': [
        'img[class*="lede-large"]',
        'img[class*="hero"]'
      ],
      'businessinsider.com': [
        'img[class*="lazy-image"]',
        '.post-content img:first-of-type'
      ],
      'medium.com': [
        'img[class*="graf-image"]',
        'figure img'
      ]
    };

    return selectorMap[domain] || [];
  }

  private async fetchHTML(url: string): Promise<string> {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ArticleImageExtractor/1.0)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Cache-Control': 'no-cache'
      },
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch HTML: ${response.status}`);
    }

    return await response.text();
  }

  private async findImagesBySelector(document: Document, selector: string, baseUrl: string): Promise<ExtractedImage[]> {
    const images: ExtractedImage[] = [];
    const elements = document.querySelectorAll(selector);

    for (const element of Array.from(elements)) {
      const imageData = this.extractImageData(element as HTMLImageElement, baseUrl);
      if (imageData) {
        images.push({
          ...imageData,
          score: 70,
          type: 'featured'
        });
      }
    }

    return images;
  }

  private extractImageData(img: HTMLImageElement, baseUrl: string): ExtractedImage | null {
    const src = img.src || img.getAttribute('data-src') || img.getAttribute('data-lazy-src');
    if (!src) return null;

    const imageUrl = this.resolveImageUrl(src, baseUrl);
    if (!imageUrl || !this.isValidImageUrl(imageUrl)) return null;

    // Extract dimensions
    const width = parseInt(img.getAttribute('width') || '0') || 
                  parseInt(img.style.width) || 0;
    const height = parseInt(img.getAttribute('height') || '0') || 
                   parseInt(img.style.height) || 0;

    // Calculate score based on various factors
    let score = 50;
    
    // Size bonus
    if (width > 300 && height > 200) score += 20;
    if (width > 600 && height > 400) score += 10;
    
    // Alt text bonus
    if (img.alt && img.alt.length > 5) score += 10;
    
    // Class name bonuses
    const className = img.className.toLowerCase();
    if (className.includes('hero') || className.includes('main')) score += 15;
    if (className.includes('featured') || className.includes('lead')) score += 10;
    if (className.includes('thumb') || className.includes('small')) score -= 10;

    return {
      url: imageUrl,
      alt: img.alt || '',
      width,
      height,
      score,
      type: 'content'
    };
  }

  private resolveImageUrl(src: string, baseUrl: string): string {
    try {
      if (src.startsWith('http')) {
        return src;
      }
      
      if (src.startsWith('//')) {
        return `https:${src}`;
      }
      
      if (src.startsWith('/')) {
        const base = new URL(baseUrl);
        return `${base.protocol}//${base.host}${src}`;
      }
      
      // Relative URL
      return new URL(src, baseUrl).href;
    } catch {
      return '';
    }
  }

  private isValidImageUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      
      // Check for valid image extensions
      const validExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
      const hasValidExtension = validExtensions.some(ext => 
        parsed.pathname.toLowerCase().includes(ext)
      );
      
      // Check for image-related paths
      const hasImagePath = parsed.pathname.includes('/image') || 
                          parsed.pathname.includes('/photo') ||
                          parsed.pathname.includes('/media');
      
      // Exclude obvious non-images
      const excludePatterns = [
        'logo', 'icon', 'avatar', 'profile', 'badge', 'button',
        'pixel', 'tracking', 'analytics', 'ad', 'banner'
      ];
      
      const hasExcludedPattern = excludePatterns.some(pattern => 
        url.toLowerCase().includes(pattern)
      );

      return (hasValidExtension || hasImagePath) && !hasExcludedPattern;
    } catch {
      return false;
    }
  }

  private async filterValidImages(candidates: ExtractedImage[]): Promise<ExtractedImage[]> {
    const validImages: ExtractedImage[] = [];
    
    // Process in batches to avoid overwhelming the server
    const batchSize = 5;
    for (let i = 0; i < candidates.length; i += batchSize) {
      const batch = candidates.slice(i, i + batchSize);
      const results = await Promise.allSettled(
        batch.map(async (candidate) => {
          const isValid = await this.validateImage(candidate.url);
          return isValid ? candidate : null;
        })
      );
      
      results.forEach((result) => {
        if (result.status === 'fulfilled' && result.value) {
          validImages.push(result.value);
        }
      });
      
      // Small delay between batches
      if (i + batchSize < candidates.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    return validImages;
  }

  private async validateImage(imageUrl: string): Promise<boolean> {
    try {
      const response = await fetch(imageUrl, {
        method: 'HEAD',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; ArticleImageExtractor/1.0)'
        },
        signal: AbortSignal.timeout(5000)
      });

      if (!response.ok) return false;

      const contentType = response.headers.get('content-type') || '';
      const contentLength = parseInt(response.headers.get('content-length') || '0');

      // Check if it's actually an image
      if (!contentType.startsWith('image/')) return false;

      // Check minimum size (avoid tiny images)
      if (contentLength > 0 && contentLength < 1000) return false;

      return true;
    } catch {
      return false;
    }
  }

  private selectBestImage(images: ExtractedImage[]): ExtractedImage {
    // Sort by score (highest first)
    const sorted = images.sort((a, b) => b.score - a.score);
    
    // Prefer images with good dimensions
    const withDimensions = sorted.filter(img => 
      img.width && img.height && img.width > 200 && img.height > 150
    );
    
    if (withDimensions.length > 0) {
      return withDimensions[0];
    }
    
    // Fallback to highest scored image
    return sorted[0];
  }

  private getDomainFallbackImage(url: string): string {
    const domain = new URL(url).hostname.replace('www.', '');
    
    // Domain-specific fallback images from Pexels
    const fallbackMap: Record<string, string> = {
      'nytimes.com': 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'washingtonpost.com': 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'cnn.com': 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'bbc.com': 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'reuters.com': 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'apnews.com': 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'bloomberg.com': 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'businessinsider.com': 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'techcrunch.com': 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      'medium.com': 'https://images.pexels.com/photos/159751/book-read-literature-pages-159751.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    };

    return fallbackMap[domain] || 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop';
  }

  private isCacheValid(url: string): boolean {
    const cached = this.cache.get(url) as any;
    if (!cached || !cached.timestamp) return false;
    
    return Date.now() - cached.timestamp < this.CACHE_TTL;
  }

  // Clean up old cache entries
  clearExpiredCache(): void {
    const now = Date.now();
    for (const [url, entry] of this.cache.entries()) {
      if (now - (entry as any).timestamp > this.CACHE_TTL) {
        this.cache.delete(url);
      }
    }
  }
}

export const imageExtractor = ImageExtractor.getInstance();