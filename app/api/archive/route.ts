import { NextRequest, NextResponse } from 'next/server';

// Rate limiting storage (in production, use Redis or database)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 10;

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

function sanitizeUrl(url: string): string {
  try {
    // Add protocol if missing
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    const parsedUrl = new URL(url);
    
    // Block malicious domains
    const blockedDomains = [
      'localhost',
      '127.0.0.1',
      '0.0.0.0',
      'internal',
      'admin',
      'example.com'
    ];
    
    if (blockedDomains.some(domain => parsedUrl.hostname.includes(domain))) {
      throw new Error('Blocked domain');
    }
    
    // Only allow http and https
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Invalid protocol');
    }
    
    return parsedUrl.toString();
  } catch (error) {
    throw new Error('Invalid URL format');
  }
}

export async function POST(request: NextRequest) {
  // Declare url variable outside try block to avoid ReferenceError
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
    url = body.url; // Assign to the declared variable
    
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    // Sanitize URL
    let sanitizedUrl: string;
    try {
      sanitizedUrl = sanitizeUrl(url);
    } catch (error: any) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    // Strategy 1: Check if already archived
    try {
      const checkUrl = `https://archive.is/newest/${encodeURIComponent(sanitizedUrl)}`;
      const checkResponse = await fetch(checkUrl, { 
        method: 'HEAD', 
        redirect: 'manual',
        signal: AbortSignal.timeout(5000)
      });
      
      // If we get a redirect, it means there's an existing archive
      if (checkResponse.status === 302) {
        const location = checkResponse.headers.get('location');
        if (location) {
          const archivedUrl = location.startsWith('http') ? location : `https://archive.is${location}`;
          return NextResponse.json({
            success: true,
            archivedUrl: archivedUrl,
            isNew: false,
            message: 'Article already archived'
          });
        }
      }
    } catch (error) {
      // Continue to direct submission if check fails
      console.log('Archive check failed, proceeding to direct submission');
    }

    // Strategy 2: Direct archive creation URL (bypasses the need to click)
    // This URL directly submits the page for archiving
    const directArchiveUrl = `https://archive.is/submit/?url=${encodeURIComponent(sanitizedUrl)}&anyway=1`;

    return NextResponse.json({
      success: true,
      submitUrl: directArchiveUrl,
      requiresClientSubmit: true,
      isDirectSubmit: true,
      message: 'Creating archive automatically...'
    });

  } catch (error: any) {
    console.error('Archive API error:', error);
    
    // Fallback strategies with direct submission URLs
    const fallbacks = [
      {
        name: 'Archive.ph',
        url: `https://archive.ph/submit/?url=${encodeURIComponent(url || '')}`
      },
      {
        name: 'Wayback Machine',
        url: `https://web.archive.org/save/${url || ''}`
      },
      {
        name: '12ft.io (Paywall Remover)',
        url: `https://12ft.io/${url || ''}`
      }
    ];

    return NextResponse.json({
      success: false,
      error: 'Primary archive service unavailable',
      fallbacks: fallbacks
    });
  }
}