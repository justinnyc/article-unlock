import { NextRequest, NextResponse } from 'next/server';
import { JSDOM } from 'jsdom';
import { imageExtractor } from '@/lib/image-extractor';

// Helper function to strip CSS that causes JSDOM parsing errors
function stripStyles(html: string): string {
  return html
    // Aggressively remove all CSS-related content to prevent JSDOM parsing errors
    .replace(/<style\b[^>]*>[\s\S]*?(?:<\/style>|$)/gi, '') // Remove style tags (including unclosed)
    .replace(/<link\s+[^>]*rel=["']stylesheet["'][^>]*\/?>/gi, '') // Remove stylesheet links
    .replace(/\s+style\s*=\s*["'][^"']*["']/gi, '') // Remove inline styles
    .replace(/@import[^;]+;/gi, '') // Remove CSS imports
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove CSS comments
    .replace(/\{[^{}]*\}/g, '') // Remove orphaned CSS rules
    .replace(/@media[^{]*\{[^{}]*\}/gi, '') // Remove malformed media queries
    // Additional aggressive CSS cleanup for problematic content
    .replace(/\.[\w-]+\s*\{[^}]*\}/g, '') // Remove any remaining CSS class definitions
    .replace(/[#.][\w-]+\s*\{[^}]*\}/g, '') // Remove CSS selectors with rules
    .replace(/transform\s*:[^;]+;/gi, '') // Remove transform properties that often cause issues
    .replace(/transition\s*:[^;]+;/gi, '') // Remove transition properties
    .replace(/animation\s*:[^;]+;/gi, '') // Remove animation properties
    .replace(/calc\([^)]*\)/gi, '') // Remove calc() functions
    .replace(/var\([^)]*\)/gi, '') // Remove CSS variables
    .replace(/rgba?\([^)]*\)/gi, 'transparent') // Replace color functions
    .replace(/hsla?\([^)]*\)/gi, 'transparent'); // Replace HSL color functions
}

// Rate limiting storage
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 5; // Lower limit for content extraction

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

// Content validation function - this is the key fix
function validateExtractedContent(article: any, originalUrl: string): { isValid: boolean; reason?: string; isPartial: boolean; warning?: string } {
  if (!article || !article.content) {
    return { isValid: false, reason: 'No content found', isPartial: false };
  }
  
  // Check if content is completely empty or just whitespace
  const actualContent = article.content.replace(/<[^>]*>/g, '').trim();
  
  if (actualContent.length < 50) {
    return { isValid: false, reason: 'Content too short - likely incomplete extraction', isPartial: false };
  }
  
  // Check for common paywall indicators
  const paywallIndicators = [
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
    'subscribe to continue reading'
  ];
  
  const lowerContent = actualContent.toLowerCase();
  const hasPaywallText = paywallIndicators.some(indicator => 
    lowerContent.includes(indicator)
  );
  
  if (hasPaywallText) {
    return { isValid: false, reason: 'Paywall detected in content', isPartial: false };
  }
  
  // Check if title indicates this is not the actual article
  const invalidTitles = [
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
  
  const lowerTitle = (article.title || '').toLowerCase();
  const hasInvalidTitle = invalidTitles.some(invalid => 
    lowerTitle.includes(invalid)
  );
  
  if (hasInvalidTitle) {
    return { isValid: false, reason: 'Title indicates this is not the actual article content', isPartial: false };
  }
  
  // Check if content is mostly empty or template text
  const emptyIndicators = [
    'loading', 
    'please wait', 
    'content not available',
    'click here if you are not redirected',
    'if you are not redirected within a few seconds'
  ];
  
  const hasEmptyIndicators = emptyIndicators.some(indicator => 
    lowerContent.includes(indicator) && actualContent.length < 500
  );
  
  if (hasEmptyIndicators) {
    return { isValid: false, reason: 'Content appears to be loading page or redirect', isPartial: false };
  }
  
  // Check if this looks like search results or error page
  if (lowerContent.includes('search') && lowerContent.includes('results') && actualContent.length < 1000) {
    return { isValid: false, reason: 'Content appears to be search results page', isPartial: false };
  }
  
  // Check if content is partial (short but valid)
  if (actualContent.length < 500) {
    return { 
      isValid: true, 
      isPartial: true, 
      warning: 'Article content appears to be incomplete or truncated. This may be due to paywall restrictions or extraction limitations.' 
    };
  }
  
  return { isValid: true, isPartial: false };
}

async function getWaybackSnapshot(url: string): Promise<string | null> {
  try {
    // First, get the latest snapshot URL from Wayback Machine API
    const apiUrl = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
    const apiResponse = await fetch(apiUrl, { signal: AbortSignal.timeout(15000) });
    
    if (!apiResponse.ok) return null;
    
    const data = await apiResponse.json();
    
    if (data.archived_snapshots?.closest?.available) {
      const snapshotUrl = data.archived_snapshots.closest.url;
      
      // Fetch the actual archived content
      const contentResponse = await fetch(snapshotUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)',
        },
        signal: AbortSignal.timeout(20000)
      });
      
      if (contentResponse.ok) {
        return await contentResponse.text();
      }
    }
    
    return null;
  } catch (error: any) {
    console.error('Wayback snapshot error:', error.message);
    return null;
  }
}

function extractArticleContent(html: string, url: string, sourceUsed: string) {
  // Strip problematic CSS before parsing with JSDOM
  const cleanHtml = stripStyles(html);
  const dom = new JSDOM(cleanHtml);
  const document = dom.window.document;
  const domain = new URL(url).hostname.replace('www.', '');
  
  // Check if this is a Wayback Machine search page or error page
  const pageTitle = document.title || '';
  const bodyText = document.body?.textContent || '';
  
  if (pageTitle.includes('Wayback Machine') && bodyText.includes('Ask the publishers to restore access')) {
    throw new Error('Got Wayback Machine search page instead of archived content');
  }
  
  if (bodyText.includes('12ft.io - You can talk 3x faster') || bodyText.includes('dictation app')) {
    throw new Error('Got 12ft.io landing page instead of article content');
  }
  
  // Check for Google Search results page
  if (pageTitle.toLowerCase().includes('google search') || 
      bodyText.includes('Please click here if you are not redirected within a few seconds')) {
    throw new Error('Got Google Search results page instead of article content');
  }
  
  // Remove unwanted elements
  const unwantedSelectors = [
    'script', 'style', 'nav', 'header', 'footer', 'aside',
    '.advertisement', '.ad', '.ads', '.social-share',
    '.comments', '.related-articles', '.newsletter-signup',
    '[class*="ad-"]', '[id*="ad-"]', '[class*="advertisement"]',
    '.sidebar', '.menu', '.navigation', '.breadcrumb',
    // Wayback Machine specific elements
    '#wm-ipp-base', '#wm-ipp', '.wb-autocomplete-suggestions',
    // Paywall elements
    '.paywall-bar', '.subscription-wall', '.meter-count'
  ];
  
  unwantedSelectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => el.remove());
  });

  // Domain-specific extraction
  if (domain === 'mdjonline.com') {
    return extractMDJOnlineContent(document, url);
  }

  // Try to find the main article content using common selectors
  const contentSelectors = [
    'article',
    '[role="main"]',
    '.article-content',
    '.post-content',
    '.entry-content',
    '.content',
    'main',
    '.story-body',
    '.article-body',
    '.post-body',
    '.entry-body',
    '.article-text',
    '.story-content'
  ];

  let articleElement = null;
  for (const selector of contentSelectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent && element.textContent.trim().length > 200) {
      articleElement = element;
      break;
    }
  }

  // Fallback: find the largest text container that contains actual article content
  if (!articleElement) {
    const allContainers = Array.from(document.querySelectorAll('div, section, article'));
    articleElement = allContainers.reduce((largest: Element | null, current: Element): Element | null => {
      const currentText = current.textContent?.trim() || '';
      const largestText = largest?.textContent?.trim() || '';
      
      // Skip containers that look like navigation, headers, or error pages
      if (currentText.includes('Wayback Machine') || 
          currentText.includes('Ask the publishers') ||
          currentText.includes('12ft.io') ||
          currentText.includes('dictation app') ||
          currentText.includes('Google Search') ||
          currentText.length < 300) {
        return largest;
      }
      
      return currentText.length > largestText.length ? current : largest;
    }, null as Element | null);
  }

  return extractGenericContent(document, articleElement, url, sourceUsed);
}

function extractMDJOnlineContent(document: Document, url: string) {
  // MDJOnline specific selectors
  const titleSelectors = [
    'h1.headline',
    'h1.article-headline', 
    'h1[itemprop="headline"]',
    '.story-heading h1',
    'h1'
  ];
  
  const authorSelectors = [
    '.byline-author-name',
    '.author-name',
    '[class*="author"]',
    '.byline a',
    '.author'
  ];
  
  const dateSelectors = [
    'time',
    '.timestamp',
    '[class*="date"]',
    '.byline time',
    '.published-date'
  ];
  
  const contentSelectors = [
    '.article-content',
    '.story-content',
    '.entry-content',
    '[itemprop="articleBody"]',
    'div.content-body',
    '.subscriber-premium-content',
    '.article-body'
  ];

  // Check for paywall first
  const paywallSelectors = [
    '.paywall-prompt',
    '.subscription-required',
    '.subscriber-only',
    '.premium-content',
    '.paywall-container'
  ];
  
  for (const selector of paywallSelectors) {
    if (document.querySelector(selector)) {
      throw new Error('MDJOnline paywall detected - article requires subscription');
    }
  }

  // Extract title
  let title = '';
  for (const selector of titleSelectors) {
    const titleEl = document.querySelector(selector);
    if (titleEl && titleEl.textContent?.trim()) {
      title = titleEl.textContent.trim();
      break;
    }
  }

  // Extract author
  let author = '';
  for (const selector of authorSelectors) {
    const authorEl = document.querySelector(selector);
    if (authorEl && authorEl.textContent?.trim()) {
      author = authorEl.textContent.trim();
      break;
    }
  }

  // Extract publish date
  let publishDate = '';
  for (const selector of dateSelectors) {
    const dateEl = document.querySelector(selector);
    if (dateEl) {
      const datetime = dateEl.getAttribute('datetime') || dateEl.textContent?.trim();
      if (datetime) {
        publishDate = datetime;
        break;
      }
    }
  }

  // Extract content
  let content = '';
  for (const selector of contentSelectors) {
    const element = document.querySelector(selector);
    if (element) {
      const paragraphs = element.querySelectorAll('p');
      const paragraphTexts = Array.from(paragraphs)
        .map(p => p.textContent?.trim())
        .filter((text): text is string => text !== null && text !== undefined && text.length > 20)
        .filter(text => !text.includes('Subscribe'))
        .filter(text => !text.includes('premium content'));
      
      if (paragraphTexts.length > 2) {
        content = paragraphTexts.join('\n\n');
        break;
      }
    }
  }

  // Validate content quality
  if (!content || content.length < 200) {
    throw new Error('MDJOnline content extraction failed - article appears to be behind paywall or content not found');
  }

  // Calculate reading time
  const wordCount = content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return {
    title: title || 'MDJOnline Article',
    content,
    author: author || 'MDJOnline',
    publishDate: publishDate || undefined,
    readingTime: readingTime > 0 ? readingTime : undefined,
    domain: 'mdjonline.com',
    originalUrl: url,
    excerpt: content.substring(0, 200) + '...'
  };
}

function extractGenericContent(document: Document, articleElement: any, url: string, sourceUsed: string) {
  // Extract title
  let title = '';
  const titleSelectors = ['h1', '.article-title', '.post-title', '.entry-title'];
  for (const selector of titleSelectors) {
    const titleEl = document.querySelector(selector);
    if (titleEl && titleEl.textContent?.trim() && 
        !titleEl.textContent.includes('Wayback Machine') &&
        !titleEl.textContent.includes('12ft.io') &&
        !titleEl.textContent.toLowerCase().includes('google search')) {
      title = titleEl.textContent.trim();
      break;
    }
  }
  
  // Fallback: use page title if no h1 found
  if (!title && document.title && 
      !document.title.includes('Wayback Machine') &&
      !document.title.includes('12ft.io') &&
      !document.title.toLowerCase().includes('google search')) {
    title = document.title.trim();
  }

  // Extract author
  let author = '';
  const authorSelectors = [
    '.author', '.byline', '[rel="author"]', '.article-author',
    '.post-author', '[class*="author"]', '[class*="byline"]'
  ];
  for (const selector of authorSelectors) {
    const authorEl = document.querySelector(selector);
    if (authorEl && authorEl.textContent?.trim()) {
      author = authorEl.textContent.trim();
      break;
    }
  }

  // Extract publish date
  let publishDate = '';
  const dateSelectors = [
    'time', '.date', '.publish-date', '.article-date',
    '[datetime]', '.post-date', '[class*="date"]'
  ];
  for (const selector of dateSelectors) {
    const dateEl = document.querySelector(selector);
    if (dateEl) {
      const datetime = dateEl.getAttribute('datetime') || dateEl.textContent?.trim();
      if (datetime) {
        publishDate = datetime;
        break;
      }
    }
  }

  // Extract image URL
  let imageUrl = '';
  const imageSelectors = [
    'meta[property="og:image"]',
    'meta[name="twitter:image"]',
    'img[class*="hero"]',
    'img[class*="featured"]',
    'img[class*="main"]',
    '.hero img',
    '.featured img',
    'article img:first-of-type'
  ];
  
  for (const selector of imageSelectors) {
    const element = document.querySelector(selector);
    if (element) {
      let src = '';
      if (element.tagName === 'META') {
        src = element.getAttribute('content') || '';
      } else {
        src = (element as HTMLImageElement).src || 
              element.getAttribute('data-src') || 
              element.getAttribute('data-lazy-src') || '';
      }
      
      if (src) {
        // Resolve relative URLs
        try {
          if (src.startsWith('http')) {
            imageUrl = src;
          } else if (src.startsWith('//')) {
            imageUrl = `https:${src}`;
          } else if (src.startsWith('/')) {
            const base = new URL(url);
            imageUrl = `${base.protocol}//${base.host}${src}`;
          } else {
            imageUrl = new URL(src, url).href;
          }
          break;
        } catch {
          continue;
        }
      }
    }
  }
  // Clean and format content
  let content = '';
  if (articleElement) {
    // Remove any remaining unwanted elements
    const moreUnwanted = articleElement.querySelectorAll(
      '.social-share, .advertisement, .ad, .newsletter, .popup, .modal, .sidebar, .wayback'
    );
    moreUnwanted.forEach((el: any) => el.remove());

    // Get the HTML content
    content = articleElement.innerHTML;
    
    // Clean up the HTML
    content = content
      .replace(/<script[^>]*>.*?<\/script>/gi, '')
      .replace(/<style[^>]*>.*?<\/style>/gi, '')
      .replace(/<!--.*?-->/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Validate content quality
  const textContent = content.replace(/<[^>]*>/g, '').trim();
  
  if (textContent.length < 100) {
    throw new Error('Extracted content is too short to be a meaningful article');
  }

  // Calculate reading time
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return {
    title: title || 'Untitled Article',
    content,
    author: author || undefined,
    publishDate: publishDate || undefined,
    imageUrl: imageUrl || undefined,
    readingTime: readingTime > 0 ? readingTime : undefined,
    domain: new URL(url).hostname,
    originalUrl: url,
    excerpt: textContent.substring(0, 200) + '...'
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  let url = '';
  
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    url = body.url;
    
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate URL
    let validUrl: string;
    try {
      validUrl = new URL(url).href;
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    const domain = new URL(validUrl).hostname.replace('www.', '');

    // Try different strategies to get the content
    let html = '';
    let sourceUsed = '';
    let extractionAttempts = [];

    // Strategy 1: Try Wayback Machine with proper API
    try {
      console.log('Attempting Wayback Machine extraction...');
      html = await getWaybackSnapshot(validUrl) || '';
      if (html && html.length > 1000) {
        sourceUsed = 'Wayback Machine';
        extractionAttempts.push({ method: 'Wayback Machine', success: true });
      } else {
        extractionAttempts.push({ method: 'Wayback Machine', success: false, reason: 'No content or too short' });
      }
    } catch (error: any) {
      console.log('Wayback Machine failed:', error.message);
      extractionAttempts.push({ method: 'Wayback Machine', success: false, reason: error.message });
    }

    // Strategy 2: Try Google Cache if Wayback failed
    if (!html) {
      try {
        console.log('Attempting Google Cache extraction...');
        const cacheUrl = `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(validUrl)}`;
        const response = await fetch(cacheUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)',
          },
          signal: AbortSignal.timeout(15000)
        });

        if (response.ok) {
          html = await response.text();
          sourceUsed = 'Google Cache';
          extractionAttempts.push({ method: 'Google Cache', success: true });
        } else {
          extractionAttempts.push({ method: 'Google Cache', success: false, reason: `HTTP ${response.status}` });
        }
      } catch (error: any) {
        console.log('Google Cache failed:', error.message);
        extractionAttempts.push({ method: 'Google Cache', success: false, reason: error.message });
      }
    }

    // Strategy 3: Direct access as last resort
    if (!html) {
      try {
        console.log('Attempting direct extraction...');
        const response = await fetch(validUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)',
          },
          signal: AbortSignal.timeout(15000)
        });

        if (response.ok) {
          html = await response.text();
          sourceUsed = 'Direct';
          extractionAttempts.push({ method: 'Direct', success: true });
        } else {
          extractionAttempts.push({ method: 'Direct', success: false, reason: `HTTP ${response.status}` });
        }
      } catch (error: any) {
        console.log('Direct access failed:', error.message);
        extractionAttempts.push({ method: 'Direct', success: false, reason: error.message });
      }
    }

    if (!html) {
      return NextResponse.json({
        success: false,
        error: 'Unable to fetch article content from any source',
        details: 'The article may be behind a paywall or temporarily unavailable.',
        extractionAttempts,
        suggestions: [
          {
            service: 'RemovePaywall',
            url: `https://www.removepaywall.com/${validUrl.replace(/^https?:\/\//, '')}`,
            description: 'Specialized paywall bypass service'
          },
          {
            service: 'Archive.is',
            url: `https://archive.is/?run=1&url=${encodeURIComponent(validUrl)}`,
            description: 'May require CAPTCHA but often works for local news sites'
          },
          {
            service: 'Wayback Machine',
            url: `https://web.archive.org/web/*/${validUrl}`,
            description: 'Check if an archived version exists'
          }
        ]
      }, { status: 404 });
    }

    // Extract and clean the article content
    let article;
    try {
      article = extractArticleContent(html, validUrl, sourceUsed);
    } catch (extractError: any) {
      console.error('Content extraction failed:', extractError.message);
      return NextResponse.json({
        success: false,
        error: 'Content extraction failed',
        details: extractError.message,
        extractionAttempts,
        suggestions: [
          {
            service: 'RemovePaywall',
            url: `https://www.removepaywall.com/${validUrl.replace(/^https?:\/\//, '')}`,
            description: 'Try this specialized paywall bypass service'
          },
          {
            service: 'Archive.is',
            url: `https://archive.is/?run=1&url=${encodeURIComponent(validUrl)}`,
            description: 'Create a new archive of this page'
          }
        ]
      }, { status: 422 });
    }

    // CRITICAL: Validate the extracted content
    const validation = validateExtractedContent(article, validUrl);
    if (!validation.isValid) {
      console.error('Content validation failed:', validation.reason);
      return NextResponse.json({
        success: false,
        error: 'Content validation failed',
        details: validation.reason,
        extractionAttempts,
        debugInfo: {
          title: article?.title,
          contentLength: article?.content?.length,
          sourceUsed
        },
        suggestions: [
          {
            service: 'RemovePaywall',
            url: `https://www.removepaywall.com/${validUrl.replace(/^https?:\/\//, '')}`,
            description: 'This service often works better for paywalled content'
          },
          {
            service: 'Archive.is',
            url: `https://archive.is/?run=1&url=${encodeURIComponent(validUrl)}`,
            description: 'Create a fresh archive of this page'
          },
          {
            service: 'Browser Extension',
            url: 'https://github.com/iamadamdev/bypass-paywalls-chrome',
            description: 'Most reliable method for consistent access'
          }
        ]
      }, { status: 422 });
    }

    const responseTime = Date.now() - startTime;
    
    // Log successful extraction
    console.log('Successful extraction:', {
      url: validUrl,
      domain,
      sourceUsed,
      contentLength: article.content.length,
      responseTime,
      title: article.title
    });

    return NextResponse.json({
      success: true,
      article,
      sourceUsed,
      responseTime,
      extractionAttempts,
      isPartial: validation.isPartial,
      warning: validation.warning
    });

  } catch (error: any) {
    const responseTime = Date.now() - startTime;
    console.error('Content extraction error:', error.message);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to extract article content',
      details: error.message || 'An unexpected error occurred during extraction',
      responseTime,
      suggestions: [
        {
          service: 'RemovePaywall',
          url: `https://www.removepaywall.com/${url?.replace(/^https?:\/\//, '') || ''}`,
          description: 'Try this alternative service'
        },
        {
          service: 'Archive.is',
          url: `https://archive.is/?run=1&url=${encodeURIComponent(url || '')}`,
          description: 'Create a new archive'
        }
      ]
    }, { status: 500 });
  }
}