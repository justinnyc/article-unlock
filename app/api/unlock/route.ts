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
  const maxRequests = 15; // Increased for multiple service checks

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

// Business Insider specific configuration
const businessInsiderConfig = {
  internalExtractionFirst: true, // Try internal extraction before external services
  extractionEndpoint: '/api/extract-businessinsider',
  fallbackServices: [
    {
      name: 'RemovePaywall',
      url: (url: string) => `https://www.removepaywall.com/${url.replace(/^https?:\/\//, '')}`,
      confidence: 'high',
      icon: '🔓',
      description: 'Specialized paywall bypass service'
    },
    {
      name: 'Archive.is',
      url: (url: string) => `https://archive.is/?run=1&url=${encodeURIComponent(url)}`,
      confidence: 'high',
      requiresCaptcha: true,
      icon: '🔒',
      description: 'Reliable archive service'
    },
    {
      name: 'Wayback Machine',
      url: (url: string) => `https://web.archive.org/web/*/${url}`,
      confidence: 'medium',
      icon: '📚',
      description: 'Internet Archive historical snapshots'
    }
  ]
};

// NY Times specific configuration based on search results
const nytimesConfig = {
  preferredServices: [
    {
      name: 'RemovePaywall',
      buildUrl: (url: string) => {
        // RemovePaywall works well for NYT according to search results
        const cleanUrl = url.replace(/^https?:\/\//, '');
        return `https://www.removepaywall.com/${cleanUrl}`;
      },
      requiresCaptcha: false,
      priority: 1,
      icon: '🔓',
      description: 'Proven to work well with NY Times articles',
      successRate: 'high'
    },
    {
      name: 'Archive.today',
      buildUrl: (url: string) => `https://archive.is/?run=1&url=${encodeURIComponent(url)}`,
      requiresCaptcha: true,
      priority: 2,
      icon: '🔒',
      description: 'Reliable but may require security check',
      successRate: 'high'
    },
    {
      name: 'Wayback Machine', 
      buildUrl: (url: string) => `https://web.archive.org/web/*/${url}`,
      requiresCaptcha: false,
      priority: 3,
      icon: '📚',
      description: 'Internet Archive historical snapshots',
      successRate: 'medium'
    },
    {
      name: 'Google Cache',
      buildUrl: (url: string) => `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`,
      requiresCaptcha: false,
      priority: 4,
      icon: '🔍',
      description: 'Google\'s cached version',
      successRate: 'medium'
    }
  ],
  // Based on search results, 12ft.io explicitly doesn't work for NYT
  blockedServices: ['12ft Ladder', '12ft.io']
};

// Other domain-specific configurations
const domainConfigs: Record<string, any> = {
  'wsj.com': {
    preferredServices: ['Archive.today', 'Wayback Machine', 'Google Cache'],
    blockedServices: ['12ft Ladder']
  },
  'ft.com': {
    preferredServices: ['Archive.today', 'Wayback Machine', 'Google Cache'],
    blockedServices: ['12ft Ladder']
  },
  'economist.com': {
    preferredServices: ['Archive.today', 'RemovePaywall', 'Wayback Machine'],
    blockedServices: ['12ft Ladder']
  }
};

const archiveServices = [
  {
    name: '12ft Ladder',
    buildUrl: (url: string) => `https://12ft.io/${url}`,
    requiresCaptcha: false,
    successRate: 'high',
    priority: 1,
    icon: '🪜',
    description: 'Direct paywall bypass, works instantly',
    blockedDomains: ['nytimes.com', 'wsj.com', 'ft.com', 'economist.com'],
    checkAvailability: async function(url: string) {
      try {
        const domain = new URL(url).hostname.replace('www.', '');
        if (this.blockedDomains) {
          return !this.blockedDomains.includes(domain);
        }
        return true;
      } catch {
        return false;
      }
    }
  },
  {
    name: 'RemovePaywall',
    buildUrl: (url: string) => {
      const cleanUrl = url.replace(/^https?:\/\//, '');
      return `https://www.removepaywall.com/${cleanUrl}`;
    },
    requiresCaptcha: false,
    successRate: 'high',
    priority: 2,
    icon: '🔓',
    description: 'Effective for major news sites including NY Times',
    checkAvailability: async () => true
  },
  {
    name: 'Wayback Machine',
    buildUrl: (url: string) => `https://web.archive.org/web/*/${url}`,
    requiresCaptcha: false,
    successRate: 'high',
    priority: 3,
    icon: '📚',
    description: 'Reliable archive, extensive coverage',
    apiEndpoint: (url: string) => `https://archive.org/wayback/available?url=${url}`,
    checkAvailability: async (url: string) => {
      try {
        const apiUrl = `https://archive.org/wayback/available?url=${url}`;
        const response = await fetch(apiUrl, { signal: AbortSignal.timeout(3000) });
        const data = await response.json();
        return data.archived_snapshots?.closest?.available || false;
      } catch {
        return false;
      }
    }
  },
  {
    name: 'Archive.today',
    buildUrl: (url: string) => `https://archive.is/?run=1&url=${encodeURIComponent(url)}`,
    requiresCaptcha: true,
    successRate: 'high',
    priority: 4,
    icon: '🔒',
    description: 'Most reliable but requires security check',
    checkAvailability: async (url: string) => {
      try {
        const checkUrl = `https://archive.is/newest/${encodeURIComponent(url)}`;
        const response = await fetch(checkUrl, { 
          method: 'HEAD', 
          redirect: 'manual',
          signal: AbortSignal.timeout(3000)
        });
        return response.status === 302; // Redirect means archive exists
      } catch {
        return false;
      }
    }
  },
  {
    name: 'Google Cache',
    buildUrl: (url: string) => `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`,
    requiresCaptcha: false,
    successRate: 'medium',
    priority: 5,
    icon: '🔍',
    description: 'Google\'s cached version (limited availability)',
    checkAvailability: async (url: string) => {
      try {
        const cacheUrl = `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`;
        const response = await fetch(cacheUrl, { 
          method: 'HEAD', 
          signal: AbortSignal.timeout(3000) 
        });
        return response.ok;
      } catch {
        return false;
      }
    }
  },
  {
    name: 'PrintFriendly',
    buildUrl: (url: string) => `https://www.printfriendly.com/p/g/${btoa(url).replace(/[+/=]/g, '')}`,
    requiresCaptcha: false,
    successRate: 'low',
    priority: 6,
    icon: '🖨️',
    description: 'Clean reading format, good for articles'
  }
];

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
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        sanitizedUrl = 'https://' + url;
      } else {
        sanitizedUrl = url;
      }
      
      const urlObj = new URL(sanitizedUrl);
      const blockedDomains = ['localhost', '127.0.0.1', 'example.com'];
      
      if (blockedDomains.some(domain => urlObj.hostname.includes(domain))) {
        throw new Error('Blocked domain');
      }
      
      sanitizedUrl = urlObj.href;
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    const domain = new URL(sanitizedUrl).hostname.replace('www.', '');
    
    // Special handling for Business Insider - prioritize internal extraction
    if (domain === 'businessinsider.com') {
      if (businessInsiderConfig.internalExtractionFirst) {
        return NextResponse.json({
          success: true,
          serviceName: 'Internal Extraction',
          attemptExtraction: true,
          extractionEndpoint: businessInsiderConfig.extractionEndpoint,
          fallbackServices: businessInsiderConfig.fallbackServices,
          isBusinessInsider: true,
          message: 'Business Insider detected! Attempting to extract article content for beautiful reading...'
        });
      }
    }
    
    // Special handling for NY Times - route directly to proven services
    if (domain === 'nytimes.com') {
      // For NY Times, we immediately return the best service without trying extraction
      const bestService = nytimesConfig.preferredServices[0]; // RemovePaywall
      
      return NextResponse.json({
        success: true,
        serviceName: bestService.name,
        archivedUrl: bestService.buildUrl(sanitizedUrl),
        requiresCaptcha: bestService.requiresCaptcha,
        directAccess: true,
        isNYTimes: true,
        message: `NY Times detected! Opening via ${bestService.name} - this service works well with NY Times articles.`,
        note: 'NY Times has advanced paywall protection. We\'re using a proven bypass method.',
        alternatives: nytimesConfig.preferredServices.slice(1).map(service => ({
          name: service.name,
          url: service.buildUrl(sanitizedUrl),
          description: service.description,
          requiresCaptcha: service.requiresCaptcha,
          icon: service.icon
        }))
      });
    }

    // Special handling for other paywall-heavy domains
    const domainConfig = domainConfigs[domain];
    if (domainConfig) {
      const preferredService = domainConfig.preferredServices[0];
      const serviceConfig = archiveServices.find(s => s.name === preferredService);
      
      if (serviceConfig) {
        return NextResponse.json({
          success: true,
          serviceName: serviceConfig.name,
          archivedUrl: serviceConfig.buildUrl(sanitizedUrl),
          requiresCaptcha: serviceConfig.requiresCaptcha,
          directAccess: true,
          message: `${domain} detected! Using ${serviceConfig.name} which works well for this site.`,
          alternatives: domainConfig.preferredServices.slice(1).map((serviceName: string) => {
            const altService = archiveServices.find(s => s.name === serviceName);
            return altService ? {
              name: altService.name,
              url: altService.buildUrl(sanitizedUrl),
              description: altService.description,
              requiresCaptcha: altService.requiresCaptcha,
              icon: altService.icon
            } : null;
          }).filter(Boolean)
        });
      }
    }

    // For other domains, use the existing logic
    // Filter and prioritize services
    const availableServices = archiveServices
      .filter(service => {
        // Skip services that are blocked for this domain
        if (service.blockedDomains?.some(blocked => domain.includes(blocked))) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.priority - b.priority);

    // Check for existing archives in parallel (prioritize 12ft.io and others)
    const quickCheckServices = availableServices.slice(0, 3); // Check top 3 services
    const availabilityChecks = await Promise.allSettled(
      quickCheckServices.map(async (service) => {
        if (service.checkAvailability) {
          const isAvailable = await service.checkAvailability(sanitizedUrl);
          return { service: service.name, available: isAvailable, url: service.buildUrl(sanitizedUrl) };
        }
        return { service: service.name, available: false, url: service.buildUrl(sanitizedUrl) };
      })
    );

    // Find first available archive (prioritizing non-CAPTCHA services)
    for (const result of availabilityChecks) {
      if (result.status === 'fulfilled' && result.value.available) {
        return NextResponse.json({
          success: true,
          archivedUrl: result.value.url,
          serviceName: result.value.service,
          isExisting: true,
          message: `Found existing archive via ${result.value.service}`
        });
      }
    }

    // No existing archives found, return all services for user selection
    const serviceOptions = availableServices.map(service => ({
      name: service.name,
      url: service.buildUrl(sanitizedUrl),
      requiresCaptcha: service.requiresCaptcha,
      successRate: service.successRate,
      description: service.description,
      icon: service.icon,
      priority: service.priority,
      recommended: service.priority <= 2 // Mark top 2 as recommended
    }));

    // Get domain-specific recommendations based on success patterns
    const domainRecommendations = getDomainRecommendations(domain);
    
    return NextResponse.json({
      success: true,
      services: serviceOptions,
      recommendedService: serviceOptions[0], // First service is best
      domainRecommendations,
      message: 'Multiple archive services available'
    });

  } catch (error: any) {
    console.error('Unlock API error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Service temporarily unavailable. Please try again.',
      fallbackServices: [
        {
          name: 'RemovePaywall',
          url: `https://www.removepaywall.com/${url?.replace(/^https?:\/\//, '') || ''}`,
          description: 'Works well with NY Times and other major sites'
        },
        {
          name: 'Archive.today',
          url: `https://archive.is/?run=1&url=${encodeURIComponent(url || '')}`,
          description: 'Reliable archive service'
        },
        {
          name: 'Wayback Machine',
          url: `https://web.archive.org/web/*/${url || ''}`,
          description: 'Internet Archive'
        }
      ]
    });
  }
}

function getDomainRecommendations(domain: string): Record<string, string> {
  // Updated domain-specific service recommendations based on search results
  const recommendations: Record<string, string> = {
    'nytimes.com': 'RemovePaywall', // Proven to work with NYT
    'businessinsider.com': 'Internal Extraction', // Try our extractor first
    'wsj.com': 'Archive.today', // WSJ blocks most services
    'ft.com': 'Archive.today', // FT blocks most services
    'economist.com': 'Archive.today', // Economist blocks most services
    'medium.com': '12ft Ladder',
    'bloomberg.com': 'RemovePaywall',
    'washingtonpost.com': 'RemovePaywall',
    'reuters.com': '12ft Ladder',
    'cnn.com': '12ft Ladder',
    'bbc.com': '12ft Ladder',
    'theguardian.com': '12ft Ladder',
    'techcrunch.com': '12ft Ladder',
    'wired.com': '12ft Ladder',
    'theatlantic.com': 'RemovePaywall',
    'newyorker.com': 'Archive.today',
    'harpers.org': 'Archive.today'
  };
  
  return { [domain]: recommendations[domain] || '12ft Ladder' };
}