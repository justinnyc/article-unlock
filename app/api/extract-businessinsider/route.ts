import { NextRequest, NextResponse } from 'next/server';
import { JSDOM } from 'jsdom';

interface ExtractionResult {
  success: boolean;
  confidence: number; // 0-100 score
  content?: string;
  title?: string;
  author?: string;
  date?: string;
  wordCount?: number;
  extractionMethod?: string;
  fullArticleDetected?: boolean;
  showInReader?: boolean;
}

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 5;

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

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const { url } = await request.json();
    
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate it's a Business Insider URL
    if (!url.includes('businessinsider.com')) {
      return NextResponse.json(
        { success: false, error: 'This endpoint is specifically for Business Insider articles' },
        { status: 400 }
      );
    }

    // Try multiple extraction methods in order of reliability
    const extractionMethods = [
      { name: 'Direct HTML Extraction', fn: () => extractDirectHTML(url) },
      { name: 'Script Tag Extraction', fn: () => extractFromScriptTags(url) },
      { name: 'RemovePaywall Service', fn: () => extractViaRemovePaywall(url) },
      { name: 'Archive Service', fn: () => extractViaArchive(url) }
    ];

    let bestResult: ExtractionResult = { success: false, confidence: 0 };
    let extractionAttempts = [];

    for (const method of extractionMethods) {
      try {
        console.log(`Attempting Business Insider extraction via ${method.name}...`);
        const result = await method.fn();
        
        extractionAttempts.push({
          method: method.name,
          success: result.success,
          confidence: result.confidence,
          wordCount: result.wordCount
        });
        
        // Keep the result with highest confidence
        if (result.confidence > bestResult.confidence) {
          bestResult = { ...result, extractionMethod: method.name };
        }
        
        // If we have high confidence, stop trying other methods
        if (result.confidence >= 90) {
          break;
        }
      } catch (error: any) {
        console.error(`${method.name} failed:`, error.message);
        extractionAttempts.push({
          method: method.name,
          success: false,
          error: error.message
        });
      }
    }

    // Determine if we should show in beautiful browser or external link
    const showInReader = bestResult.confidence >= 85 && bestResult.fullArticleDetected;

    return NextResponse.json({
      ...bestResult,
      showInReader,
      extractionAttempts,
      recommendation: showInReader 
        ? 'Full article extracted - displaying in reader'
        : 'Partial content detected - recommend external viewing'
    });

  } catch (error: any) {
    console.error('Business Insider extraction error:', error.message);
    return NextResponse.json({
      success: false,
      confidence: 0,
      error: error.message,
      showInReader: false
    });
  }
}

async function extractDirectHTML(url: string): Promise<ExtractionResult> {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
      'Cache-Control': 'no-cache',
      'DNT': '1',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1'
    },
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Failed to fetch Business Insider article`);
  }

  const html = await response.text();
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  // Business Insider specific selectors based on their current structure
  const selectors = {
    title: [
      'h1.post-headline',
      'h1.content-title', 
      'h1[data-e2e-name="headline"]',
      'h1[data-module="ArticleHeader"]',
      'meta[property="og:title"]',
      '.headline h1',
      'h1'
    ],
    content: [
      '.content-lock-content .post-content',
      'div[data-piano-inline-content-wrapper]',
      '.post-content',
      'div[data-content-type="article-body"]',
      '.article-content',
      '.story-body',
      '.entry-content',
      '[data-module="ArticleBody"]'
    ],
    author: [
      '.byline-author-name a',
      '.author-name',
      'span[data-e2e-name="byline-name"]',
      '.byline a',
      '[data-module="Byline"] a'
    ],
    date: [
      'time[datetime]',
      '.timestamp',
      'span[data-e2e-name="byline-timestamp"]',
      '.byline time',
      '[data-module="Byline"] time'
    ]
  };

  // Extract title
  let title = '';
  for (const selector of selectors.title) {
    const element = doc.querySelector(selector);
    if (element) {
      title = element.getAttribute('content') || element.textContent?.trim() || '';
      if (title && !title.toLowerCase().includes('business insider')) {
        break;
      }
    }
  }

  // Extract content with confidence scoring
  let content = '';
  let confidence = 0;
  let contentSource = '';
  
  for (const selector of selectors.content) {
    const element = doc.querySelector(selector);
    if (element) {
      // Remove paywall elements within content
      const paywallElements = element.querySelectorAll('.paywall, .subscription-wall, .piano-inline-content');
      paywallElements.forEach(el => el.remove());
      
      const paragraphs = element.querySelectorAll('p');
      const extractedContent = Array.from(paragraphs)
        .map(p => p.textContent?.trim())
        .filter((text): text is string => text !== null && text !== undefined && text.length > 20)
        .filter(text => !text.toLowerCase().includes('subscribe to read'))
        .filter(text => !text.toLowerCase().includes('insider today'))
        .join('\n\n');
      
      if (extractedContent.length > content.length) {
        content = extractedContent;
        contentSource = selector;
      }
    }
  }

  // Calculate confidence based on content characteristics
  if (content) {
    const wordCount = content.split(' ').length;
    
    // Business Insider articles typically have 300-1500 words
    if (wordCount >= 400) {
      confidence = 95;
    } else if (wordCount >= 300) {
      confidence = 85;
    } else if (wordCount >= 200) {
      confidence = 70;
    } else if (wordCount >= 100) {
      confidence = 50;
    } else {
      confidence = 30;
    }

    // Check for paywall indicators that reduce confidence
    const paywallIndicators = [
      'Subscribe to read the full story',
      'Already a subscriber?',
      'Sign up for our newsletter',
      'This is a preview of',
      'Insider Today',
      'Subscribe to Business Insider'
    ];

    const hasPaywallText = paywallIndicators.some(indicator => 
      content.toLowerCase().includes(indicator.toLowerCase())
    );

    if (hasPaywallText) {
      confidence = Math.min(confidence, 40);
    }

    // Boost confidence if we found content in premium selectors
    if (contentSource.includes('content-lock-content') || contentSource.includes('piano-inline')) {
      confidence = Math.min(confidence + 10, 100);
    }

    // Check if we likely have the full article
    const fullArticleIndicators = [
      wordCount >= 400,
      !hasPaywallText,
      content.includes('.') && content.split('.').length > 5, // Multiple sentences
      title && content.toLowerCase().includes(title.toLowerCase().split(' ')[0]) // Content relates to title
    ];

    const fullArticleDetected = fullArticleIndicators.filter(Boolean).length >= 3;

    return {
      success: true,
      confidence,
      content,
      title: title || 'Business Insider Article',
      author: extractAuthor(doc, selectors.author),
      date: extractDate(doc, selectors.date),
      wordCount,
      fullArticleDetected
    };
  }

  return { success: false, confidence: 0 };
}

async function extractFromScriptTags(url: string): Promise<ExtractionResult> {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)'
    },
    signal: AbortSignal.timeout(10000)
  });
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Failed to fetch for script extraction`);
  }

  const html = await response.text();
  
  // Look for structured data in script tags
  const scriptRegex = /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs;
  const matches = Array.from(html.matchAll(scriptRegex));
  
  for (const match of matches) {
    try {
      const jsonData = JSON.parse(match[1]);
      
      if (jsonData['@type'] === 'NewsArticle' || jsonData['@type'] === 'Article') {
        const content = jsonData.articleBody || '';
        const wordCount = content.split(' ').length;
        
        return {
          success: true,
          confidence: wordCount >= 300 ? 95 : 70,
          content,
          title: jsonData.headline,
          author: jsonData.author?.name || jsonData.author,
          date: jsonData.datePublished,
          wordCount,
          fullArticleDetected: wordCount >= 300
        };
      }
    } catch (e) {
      continue;
    }
  }
  
  return { success: false, confidence: 0 };
}

async function extractViaRemovePaywall(url: string): Promise<ExtractionResult> {
  try {
    const cleanUrl = url.replace(/^https?:\/\//, '');
    const removepaywalUrl = `https://www.removepaywall.com/${cleanUrl}`;
    
    const response = await fetch(removepaywalUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)'
      },
      signal: AbortSignal.timeout(15000)
    });
    
    if (response.ok) {
      const html = await response.text();
      const dom = new JSDOM(html);
      const doc = dom.window.document;
      
      // Extract content from RemovePaywall's processed page
      const contentElement = doc.querySelector('article, .article-content, .post-content, main');
      if (contentElement) {
        const content = contentElement.textContent?.trim() || '';
        const wordCount = content.split(' ').length;
        
        return {
          success: true,
          confidence: wordCount >= 300 ? 80 : 60,
          content,
          title: doc.querySelector('h1')?.textContent?.trim() || 'Business Insider Article',
          wordCount,
          fullArticleDetected: wordCount >= 300
        };
      }
    }
  } catch (error: any) {
    console.error('RemovePaywall extraction failed:', error.message);
  }
  
  return { success: false, confidence: 0 };
}

async function extractViaArchive(url: string): Promise<ExtractionResult> {
  try {
    // Check Wayback Machine for archived version
    const apiUrl = `https://archive.org/wayback/available?url=${encodeURIComponent(url)}`;
    const apiResponse = await fetch(apiUrl, { signal: AbortSignal.timeout(5000) });
    
    if (apiResponse.ok) {
      const data = await apiResponse.json();
      
      if (data.archived_snapshots?.closest?.available) {
        const snapshotUrl = data.archived_snapshots.closest.url;
        
        const contentResponse = await fetch(snapshotUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; ArticleExtractor/1.0)'
          },
          signal: AbortSignal.timeout(15000)
        });
        
        if (contentResponse.ok) {
          const html = await contentResponse.text();
          // Reuse direct extraction logic on archived content
          return await extractDirectHTML(snapshotUrl);
        }
      }
    }
  } catch (error: any) {
    console.error('Archive extraction failed:', error.message);
  }
  
  return { success: false, confidence: 0 };
}

function extractAuthor(doc: Document, selectors: string[]): string {
  for (const selector of selectors) {
    const element = doc.querySelector(selector);
    if (element) {
      const authorText = element.textContent?.trim() || '';
      if (authorText && !authorText.toLowerCase().includes('business insider')) {
        return authorText;
      }
    }
  }
  return 'Business Insider';
}

function extractDate(doc: Document, selectors: string[]): string {
  for (const selector of selectors) {
    const element = doc.querySelector(selector);
    if (element) {
      const datetime = element.getAttribute('datetime');
      if (datetime) return datetime;
      const dateText = element.textContent?.trim();
      if (dateText) return dateText;
    }
  }
  return '';
}