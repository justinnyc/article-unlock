export class PaywallRouter {
  private static domainStrategies: Record<string, string[]> = {
    // Hard paywalls - prioritize archive services
    'nytimes.com': ['RemovePaywall', 'Archive.is', 'GoogleCache'],
    'wsj.com': ['Archive.is', 'RemovePaywall'],
    'ft.com': ['Archive.is', 'RemovePaywall'],
    'economist.com': ['Archive.is', 'RemovePaywall'],
    'thetimes.co.uk': ['Archive.is', 'RemovePaywall'],
    'telegraph.co.uk': ['RemovePaywall', 'Archive.is'],
    
    // Metered paywalls - can try multiple methods
    'washingtonpost.com': ['RemovePaywall', '12ft.io', 'IncognitoMode'],
    'medium.com': ['12ft.io', 'IncognitoMode', 'RemovePaywall'],
    'theatlantic.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    'newyorker.com': ['RemovePaywall', 'Archive.is'],
    'wired.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    'vanityfair.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    
    // Business/Finance - mixed approaches
    'bloomberg.com': ['Archive.is', 'RemovePaywall'], // 12ft blocked
    'barrons.com': ['RemovePaywall', 'Archive.is'],
    'hbr.org': ['RemovePaywall', 'Archive.is'],
    'foreignpolicy.com': ['RemovePaywall', 'Archive.is'],
    
    // Regional newspapers
    'latimes.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    'chicagotribune.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    'miamiherald.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    'bostonglobe.com': ['RemovePaywall', 'Archive.is', '12ft.io'],
    
    // Special cases
    'businessinsider.com': ['InternalExtraction', 'RemovePaywall', '12ft.io'],
    'nationalgeographic.com': ['RemovePaywall', 'Archive.is'],
    'newrepublic.com': ['RemovePaywall', '12ft.io', 'Archive.is'],
    
    // CNBC - soft paywall, usually works well with multiple methods
    'cnbc.com': ['RemovePaywall', '12ft.io', 'ReaderMode', 'GoogleCache']
  };

  private static confidenceThresholds: Record<string, number> = {
    // Sites with better extraction success
    'medium.com': 80,
    'theatlantic.com': 85,
    'businessinsider.com': 85,
    'wired.com': 85,
    'washingtonpost.com': 80,
    'cnbc.com': 75, // CNBC often has shorter breaking news articles
    
    // Harder sites require higher confidence
    'nytimes.com': 90,
    'wsj.com': 95,
    'ft.com': 95,
    'economist.com': 90,
    'bloomberg.com': 90,
    
    // Default threshold
    'default': 85
  };

  static getOptimalStrategy(url: string): string[] {
    const domain = new URL(url).hostname.replace('www.', '');
    
    for (const [key, strategies] of Object.entries(this.domainStrategies)) {
      if (domain.includes(key)) {
        return strategies;
      }
    }
    
    // Default strategy for unknown sites
    return ['RemovePaywall', '12ft.io', 'Archive.is'];
  }
  
  static getConfidenceThreshold(url: string): number {
    const domain = new URL(url).hostname.replace('www.', '');
    
    for (const [key, threshold] of Object.entries(this.confidenceThresholds)) {
      if (domain.includes(key)) {
        return threshold;
      }
    }
    
    return this.confidenceThresholds.default;
  }

  static getSiteInfo(url: string): {
    name: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Very Hard';
    paywallType: string;
    successRate: string;
    recommendedMethods: string[];
  } {
    const domain = new URL(url).hostname.replace('www.', '');
    
    const siteDatabase: Record<string, any> = {
      'nytimes.com': {
        name: 'New York Times',
        difficulty: 'Hard',
        paywallType: 'Hard Metered',
        successRate: '85%',
        recommendedMethods: ['RemovePaywall', 'Archive.is']
      },
      'wsj.com': {
        name: 'Wall Street Journal',
        difficulty: 'Very Hard',
        paywallType: 'Hard Paywall',
        successRate: '70%',
        recommendedMethods: ['Archive.is', 'RemovePaywall']
      },
      'medium.com': {
        name: 'Medium',
        difficulty: 'Easy',
        paywallType: 'Soft Metered',
        successRate: '95%',
        recommendedMethods: ['12ft.io', 'Incognito Mode']
      },
      'businessinsider.com': {
        name: 'Business Insider',
        difficulty: 'Easy',
        paywallType: 'Soft Metered',
        successRate: '95%',
        recommendedMethods: ['Internal Extraction', 'RemovePaywall']
      },
      'theatlantic.com': {
        name: 'The Atlantic',
        difficulty: 'Medium',
        paywallType: 'Metered',
        successRate: '90%',
        recommendedMethods: ['RemovePaywall', '12ft.io']
      },
      'cnbc.com': {
        name: 'CNBC',
        difficulty: 'Easy',
        paywallType: 'Soft Paywall',
        successRate: '95%',
        recommendedMethods: ['RemovePaywall', '12ft.io']
      }
    };

    for (const [key, info] of Object.entries(siteDatabase)) {
      if (domain.includes(key)) {
        return info;
      }
    }

    return {
      name: 'Unknown Site',
      difficulty: 'Medium',
      paywallType: 'Unknown',
      successRate: '80%',
      recommendedMethods: ['RemovePaywall', '12ft.io']
    };
  }

  static isHighSuccessRateSite(url: string): boolean {
    const domain = new URL(url).hostname.replace('www.', '');
    const highSuccessSites = [
      'medium.com',
      'businessinsider.com',
      'theatlantic.com',
      'wired.com',
      'washingtonpost.com',
      'latimes.com',
      'cnbc.com' // CNBC typically has good extraction success
    ];

    return highSuccessSites.some(site => domain.includes(site));
  }

  static getBlockedMethods(url: string): string[] {
    const domain = new URL(url).hostname.replace('www.', '');
    
    const blockedMethods: Record<string, string[]> = {
      'nytimes.com': ['12ft.io'],
      'wsj.com': ['12ft.io', 'GoogleCache'],
      'ft.com': ['12ft.io'],
      'bloomberg.com': ['12ft.io'],
      'economist.com': ['12ft.io']
    };

    for (const [key, blocked] of Object.entries(blockedMethods)) {
      if (domain.includes(key)) {
        return blocked;
      }
    }

    return [];
  }
}

function getDomainSpecificTips(url: string): string[] {
  const domain = new URL(url).hostname.replace('www.', '');
  
  const tips: Record<string, string[]> = {
    'nytimes.com': [
      'Try incognito/private browsing mode',
      'Clear cookies and try again',
      'RemovePaywall works well for NY Times',
      'Archive.is is very reliable but may require CAPTCHA'
    ],
    'medium.com': [
      'Use incognito mode for 3 free articles per month',
      '12ft.io works excellently with Medium',
      'Clear Medium cookies to reset article count'
    ],
    'wsj.com': [
      'WSJ has very strict paywall protection',
      'Archive.is is most reliable option',
      'Google search for article title may show cached version'
    ],
    'businessinsider.com': [
      'Our specialized extractor works great',
      'Business Insider has soft paywall',
      'Multiple methods available'
    ],
    'cnbc.com': [
      'CNBC usually has soft paywalls',
      'Breaking news articles are often shorter',
      'Multiple extraction methods work well',
      'RemovePaywall and 12ft.io both effective'
    ]
  };

  for (const [key, tipList] of Object.entries(tips)) {
    if (domain.includes(key)) {
      return tipList;
    }
  }

  return [
    'Try incognito/private browsing mode',
    'Clear cookies and try again',
    'Multiple archive services available'
  ];
}