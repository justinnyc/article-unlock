"use client";

import { useState, useEffect } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StickySidebarAdProps {
  adSlot: string;
  className?: string;
}

export function StickySidebarAd({ adSlot, className }: StickySidebarAdProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      const scrolled = window.scrollY > 200;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed right-4 top-1/2 transform -translate-y-1/2 z-40',
        'hidden xl:block',
        'bg-white rounded-lg shadow-lg border border-gray-200',
        'transition-all duration-300 ease-in-out',
        (!isVisible || !isScrolled || !isMounted) ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100',
        className
      )}
    >
      <div className="relative">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-700 transition-colors z-10"
          aria-label="Close ad"
        >
          <X className="w-3 h-3" />
        </button>
        
        <div className="p-2">
          <div className="text-xs text-gray-400 text-center mb-1">Advertisement</div>
          {isMounted && isVisible && isScrolled ? (
            <AdSenseUnit
              adSlot={adSlot}
              adFormat="rectangle"
              className="w-80 h-64"
              sticky={false}
            />
          ) : (
            <div className="w-80 h-64 bg-gray-100 rounded" />
          )}
        </div>
      </div>
    </div>
  );
}