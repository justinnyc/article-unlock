'use client';

import { useEffect, useState } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { cn } from '@/lib/utils';

interface ResponsiveAdWrapperProps {
  adSlot: string;
  className?: string;
  desktopSize?: { width: number; height: number };
  mobileSize?: { width: number; height: number };
  label?: string;
}

export function ResponsiveAdWrapper({
  adSlot,
  className = '',
  desktopSize = { width: 728, height: 90 },
  mobileSize = { width: 320, height: 50 },
  label = 'Advertisement'
}: ResponsiveAdWrapperProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Mark as loaded after a brief delay to ensure layout is stable
    const timer = setTimeout(() => setIsLoaded(true), 100);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  // Always use desktop size for SSR to prevent hydration mismatch
  const size = isClient && isMobile ? mobileSize : desktopSize;

  return (
    <div className={cn('w-full overflow-hidden', className)}>
      <div className="text-xs text-gray-400 text-center mb-1">{label}</div>
      <div className="flex justify-center">
        <div 
          style={{
            width: `${size.width}px`,
            maxWidth: '100%',
            minHeight: `${size.height}px`
          }}
        >
          {isClient && isLoaded ? (
            <AdSenseUnit
              adSlot={adSlot}
              adFormat={isMobile ? 'horizontal' : 'horizontal'}
              style={{
                width: '100%',
                minHeight: `${size.height}px`,
              }}
            />
          ) : (
            <div 
              className="bg-gray-100 animate-pulse rounded border border-gray-200 flex items-center justify-center"
              style={{
                height: `${size.height}px`,
                width: '100%'
              }}
            >
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}