'use client';

import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';

interface AdSenseUnitProps {
  adSlot: string;
  adFormat?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  adLayout?: string;
  adLayoutKey?: string;
  className?: string;
  style?: React.CSSProperties;
  responsive?: boolean;
  sticky?: boolean;
  stickyOffset?: number;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export function AdSenseUnit({
  adSlot,
  adFormat = 'auto',
  adLayout,
  adLayoutKey,
  className,
  style,
  responsive = true,
  sticky = false,
  stickyOffset = 0,
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const insRef = useRef<HTMLElement>(null);
  const hasAdLoaded = useRef(false);
  const initAttempts = useRef(0);
  const maxAttempts = 3;
  
  const [isVisible, setIsVisible] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  // Load AdSense script and check availability
  useEffect(() => {
    // Check if AdSense script is already loaded
    if (typeof window !== 'undefined') {
      if (window.adsbygoogle) {
        setScriptLoaded(true);
      } else {
        // Load AdSense script manually if not already present
        const existingScript = document.getElementById('adsense-main-script');
        
        if (!existingScript && ADSENSE_CONFIG.publisherId) {
          const script = document.createElement('script');
          script.id = 'adsense-main-script';
          script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CONFIG.publisherId}`;
          script.async = true;
          script.crossOrigin = 'anonymous';
          
          script.addEventListener('load', () => {
            console.log('AdSense script loaded successfully');
            setScriptLoaded(true);
          });
          
          script.addEventListener('error', (e) => {
            console.error('AdSense script failed to load:', e);
            setHasError(true);
          });
          
          document.head.appendChild(script);
        } else if (existingScript) {
          // Script already exists, check if adsbygoogle is available
          const checkScript = () => {
            if (window.adsbygoogle) {
              setScriptLoaded(true);
            } else {
              setTimeout(checkScript, 100);
            }
          };
          checkScript();
        }
      }
    }
  }, []);

  // Visibility and width checking
  useEffect(() => {
    if (!adRef.current) return;

    const checkVisibility = () => {
      if (!adRef.current) return false;
      
      const rect = adRef.current.getBoundingClientRect();
      const hasWidth = rect.width > 0;
      const hasHeight = rect.height > 0;
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
      
      return hasWidth && hasHeight && isInViewport;
    };

    // Initial visibility check with delay
    const initialCheck = setTimeout(() => {
      if (checkVisibility()) {
        setIsVisible(true);
      }
    }, 100);

    // Set up intersection observer for lazy loading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRect.width > 0) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (adRef.current) {
      observer.observe(adRef.current);
    }

    // Resize handler
    const handleResize = () => {
      if (checkVisibility() && !isVisible) {
        setIsVisible(true);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(initialCheck);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isVisible]);

  // AdSense initialization
  useEffect(() => {
    if (!isVisible || !scriptLoaded || hasAdLoaded.current || hasError) return;

    const initializeAd = () => {
      try {
        // Check if AdSense is available
        if (!window.adsbygoogle) {
          console.log('AdSense not loaded yet, retrying...');
          initAttempts.current++;
          
          if (initAttempts.current < maxAttempts) {
            setTimeout(initializeAd, 1000);
          }
          return;
        }

        // Final width check before initialization
        if (adRef.current && insRef.current) {
          const containerRect = adRef.current.getBoundingClientRect();
          const insRect = insRef.current.getBoundingClientRect();
          
          if (containerRect.width === 0 || insRect.width === 0) {
            console.warn('Container or ins element has 0 width, retrying...');
            initAttempts.current++;
            
            if (initAttempts.current < maxAttempts) {
              setTimeout(initializeAd, 1000);
            } else {
              console.error('Failed to initialize ad after max attempts - zero width');
              setHasError(true);
            }
            return;
          }
        }

        // Initialize the ad
        window.adsbygoogle.push({});
        hasAdLoaded.current = true;
        console.log('AdSense unit initialized successfully');
        
      } catch (error: any) {
        console.error('AdSense initialization error:', error);
        
        // Handle specific error types
        if (error.message?.includes('availableWidth=0') || error.message?.includes('No slot size')) {
          initAttempts.current++;
          
          if (initAttempts.current < maxAttempts) {
            console.log(`Retrying AdSense initialization (attempt ${initAttempts.current})`);
            setTimeout(initializeAd, 1500);
          } else {
            console.error('Max retry attempts reached for AdSense initialization');
            setHasError(true);
          }
        } else {
          setHasError(true);
        }
      }
    };

    // Start initialization with a small delay
    const timer = setTimeout(initializeAd, 200);
    return () => clearTimeout(timer);
  }, [isVisible, scriptLoaded, hasError]);

  // Error state
  if (hasError) {
    return (
      <div className={cn('bg-gray-50 border border-gray-200 rounded p-4 text-center', className)}>
        <div className="text-xs text-gray-400">Advertisement</div>
        <div className="text-sm text-gray-500 mt-1">Ad space</div>
      </div>
    );
  }

  const adProps: any = {
    'data-ad-client': ADSENSE_CONFIG.publisherId,
    'data-ad-slot': adSlot,
    'data-ad-format': adFormat,
  };

  if (adLayout) adProps['data-ad-layout'] = adLayout;
  if (adLayoutKey) adProps['data-ad-layout-key'] = adLayoutKey;
  if (responsive) adProps['data-full-width-responsive'] = 'true';

  return (
    <div
      ref={adRef}
      className={cn(
        'adsense-unit w-full',
        sticky && 'sticky',
        className
      )}
      style={{
        ...style,
        ...(sticky && { top: `${stickyOffset}px` }),
        minHeight: '90px', // Ensure minimum height
        minWidth: '300px', // Ensure minimum width
      }}
    >
      {isVisible && scriptLoaded && (
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ 
            display: 'block',
            width: '100%',
            height: 'auto',
            minHeight: '90px',
            ...style 
          }}
          {...adProps}
        />
      )}
    </div>
  );
}