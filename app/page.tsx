import { HeroSection } from '@/components/hero-section';
import { HowItWorks } from '@/components/how-it-works';
import { RecentSearches } from '@/components/recent-searches';
import { Footer } from '@/components/footer';
import dynamic from 'next/dynamic';

// Optimized AdSense Components - dynamically imported to prevent hydration errors
import { HeaderBannerAd } from '@/components/adsense/header-banner-ad';
import { FooterAd } from '@/components/adsense/footer-ad';

// Components that use client-side APIs must be dynamically imported with SSR disabled
const AdBlockerFriendly = dynamic(() => import('@/components/adsense/ad-blocker-friendly').then(mod => mod.AdBlockerFriendly), {
  ssr: false
});

const ResponsiveAdWrapper = dynamic(() => import('@/components/adsense/responsive-ad-wrapper').then(mod => mod.ResponsiveAdWrapper), {
  ssr: false
});

const StickySidebarAd = dynamic(() => import('@/components/adsense/sticky-sidebar-ad').then(mod => mod.StickySidebarAd), {
  ssr: false
});

const MobileStickyAd = dynamic(() => import('@/components/adsense/mobile-sticky-ad').then(mod => mod.MobileStickyAd), {
  ssr: false
});

import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { EnhancedStructuredData } from '@/components/seo/structured-data';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Enhanced Structured Data for Rich Snippets */}
      <EnhancedStructuredData />
      
      {/* Ad Blocker Detection */}
      <AdBlockerFriendly />
      
      {/* Header Ad Banner - Desktop Only */}
      <HeaderBannerAd 
        adSlot={ADSENSE_CONFIG.adSlots.headerBanner}
        className="hidden md:block"
      />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* High-CTR In-Content Ad - Strategic placement after hero */}
      <ResponsiveAdWrapper 
        adSlot={ADSENSE_CONFIG.adSlots.inContentRectangle}
        className="my-12"
        desktopSize={{ width: 728, height: 90 }}
        mobileSize={{ width: 320, height: 50 }}
      />
      
      {/* How It Works */}
      <HowItWorks />
      
      {/* Recent Searches - History Section */}
      <RecentSearches />
      
      {/* Sticky Sidebar Ad - Desktop Only */}
      <StickySidebarAd 
        adSlot={ADSENSE_CONFIG.adSlots.sidebarSticky}
      />
      
      {/* Mobile Sticky Ad - Mobile Only */}
      <MobileStickyAd 
        adSlot={ADSENSE_CONFIG.adSlots.mobileSticky}
      />
      
      {/* Footer */}
      <Footer />
      
      {/* Footer Ad */}
      <FooterAd 
        adSlot={ADSENSE_CONFIG.adSlots.footerBanner}
        className="mt-8"
      />
    </main>
  );
}