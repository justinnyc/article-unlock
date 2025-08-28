import { NextRequest, NextResponse } from 'next/server';

// Rate limiting for error logging
const errorRateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getErrorRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

function isErrorRateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 5; // Max 5 error reports per minute

  const record = errorRateLimitMap.get(key);
  
  if (!record || now > record.resetTime) {
    errorRateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }
  
  if (record.count >= maxRequests) {
    return true;
  }
  
  record.count++;
  return false;
}

interface ErrorLogData {
  url: string;
  error: string;
  userAgent: string;
  timestamp: string;
  userEmail?: string;
  errorStack?: string;
  attemptedServices?: string[];
  responseTime?: number;
  domain: string;
}

// In production, this would send to your actual email service
async function sendErrorNotification(errorData: ErrorLogData) {
  // Dummy email service - replace with actual implementation
  const emailPayload = {
    to: 'errors@article-archive.app', // Your dummy email address
    subject: `Article Load Failed: ${errorData.domain}`,
    body: `
      Article Load Error Report
      ========================
      
      URL: ${errorData.url}
      Domain: ${errorData.domain}
      Error: ${errorData.error}
      Timestamp: ${errorData.timestamp}
      User Agent: ${errorData.userAgent}
      Response Time: ${errorData.responseTime}ms
      Attempted Services: ${errorData.attemptedServices?.join(', ') || 'None'}
      
      ${errorData.userEmail ? `User Email for Notification: ${errorData.userEmail}` : 'No user email provided'}
      
      Error Stack:
      ${errorData.errorStack || 'No stack trace available'}
      
      ---
      This is an automated error report from Article Archive.
    `
  };

  // Log to console for now (replace with actual email service)
  console.log('ERROR NOTIFICATION:', emailPayload);
  
  // In production, you would integrate with services like:
  // - SendGrid
  // - AWS SES
  // - Nodemailer
  // - Resend
  // - etc.
  
  return true;
}

async function notifyUserWhenFixed(userEmail: string, url: string) {
  // Store user notification request (in production, use database)
  const notificationPayload = {
    to: userEmail,
    subject: 'Article Now Available - Article Archive',
    body: `
      Good news! The article you requested is now available.
      
      Article URL: ${url}
      
      You can now read it at: ${process.env.NEXT_PUBLIC_BASE_URL || 'https://article-archive.app'}
      
      Thank you for using Article Archive!
    `
  };

  // Log notification request
  console.log('USER NOTIFICATION REQUEST:', notificationPayload);
  
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getErrorRateLimitKey(request);
    if (isErrorRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Too many error reports. Please wait before submitting another.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { url, error, userEmail, errorStack, attemptedServices, responseTime } = body;
    
    if (!url || !error) {
      return NextResponse.json(
        { success: false, error: 'URL and error message are required' },
        { status: 400 }
      );
    }

    // Validate URL
    let validUrl: string;
    let domain: string;
    try {
      const urlObj = new URL(url);
      validUrl = urlObj.href;
      domain = urlObj.hostname;
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Validate email if provided
    if (userEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userEmail)) {
        return NextResponse.json(
          { success: false, error: 'Invalid email format' },
          { status: 400 }
        );
      }
    }

    const errorData: ErrorLogData = {
      url: validUrl,
      error,
      userAgent: request.headers.get('user-agent') || 'Unknown',
      timestamp: new Date().toISOString(),
      userEmail,
      errorStack,
      attemptedServices,
      responseTime,
      domain
    };

    // Send error notification to admin
    await sendErrorNotification(errorData);

    // If user provided email, store notification request
    if (userEmail) {
      await notifyUserWhenFixed(userEmail, validUrl);
    }

    // Track in analytics
    if (typeof globalThis !== 'undefined' && (globalThis as any).gtag) {
      (globalThis as any).gtag('event', 'article_load_error', {
        'event_category': 'error',
        'event_label': domain,
        'custom_parameter_1': error,
        'value': responseTime || 0
      });
    }

    return NextResponse.json({
      success: true,
      message: userEmail 
        ? 'Error logged and you will be notified when the issue is fixed.'
        : 'Error logged successfully. Thank you for the report.'
    });

  } catch (error: any) {
    console.error('Error logging API error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to log error. Please try again later.'
    }, { status: 500 });
  }
}