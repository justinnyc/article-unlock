'use client';
'use client';

import { useState, useEffect } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileStickyAdProps {
  adSlot: string;
  className?: string;
}

export function MobileStickyAd({ adSlot, className }: MobileStickyAdProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50',
        'md:hidden', // Only show on mobile
        'bg-white border-t border-gray-200 shadow-lg',
        'transition-transform duration-300 ease-in-out',
        (!isVisible || !isScrolled || !isMounted) ? 'transform translate-y-full opacity-0 pointer-events-none' : 'transform translate-y-0 opacity-100',
        className
      )}
    >
      <div className="relative">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-1 right-1 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700 transition-colors z-10"
          aria-label="Close ad"
        >
          <X className="w-3 h-3" />
        </button>
        
        <div className="p-2">
          <div className="text-xs text-gray-400 text-center mb-1">Advertisement</div>
          {isMounted && isVisible && isScrolled ? (
            <AdSenseUnit
              adSlot={adSlot}
              adFormat="horizontal"
              className="w-full h-16"
              responsive={true}
            />
          ) : (
            <div className="w-full h-16 bg-gray-100 rounded" />
          )}
        </div>
      </div>
    </div>
  );
}