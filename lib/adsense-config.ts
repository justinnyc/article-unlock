// AdSense Configuration
// Publisher ID: pub-2857800089595034

export const ADSENSE_CONFIG = {
  publisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || 'ca-pub-2857800089595034',
  adSlots: {
    // You'll need to create these ad units in your AdSense dashboard
    // For now, using placeholder slots - replace with actual slot IDs from AdSense
    headerBanner: '1234567890',
    inContentRectangle: '1234567891', 
    sidebarSticky: '1234567892',
    footerBanner: '1234567893',
    mobileSticky: '1234567894',
    articleTop: '1234567895',
    articleBottom: '1234567896',
  },
  settings: {
    autoAds: true, // Enable auto ads for additional revenue
    lazyLoading: true,
    respectPrivacy: true,
  }
};

// Ad placement strategy for maximum CTR - optimized for article reading
const AD_PLACEMENT_STRATEGY = {
  // Article top: High visibility after title
  articleTop: {
    delay: 1000,
    priority: 'high',
    format: 'rectangle',
    placement: 'after-title',
  },
  
  // In-content: Natural placement within article
  inContent: {
    delay: 2000,
    priority: 'high',
    format: 'rectangle',
    placement: 'mid-article',
  },
  
  // Article bottom: End of content engagement
  articleBottom: {
    delay: 3000,
    priority: 'medium',
    format: 'rectangle',
    placement: 'after-content',
  },
  
  // Sidebar: Sticky but dismissible (desktop only)
  sidebar: {
    delay: 4000,
    priority: 'medium',
    format: 'rectangle',
    sticky: true,
    dismissible: true,
  },
  
  // Mobile sticky: Bottom placement, easily dismissible
  mobileSticky: {
    delay: 5000,
    priority: 'medium',
    format: 'horizontal',
    sticky: true,
    dismissible: true,
  },
  
  // Footer: Low priority, loads last
  footer: {
    delay: 6000,
    priority: 'low',
    format: 'horizontal',
  },
};