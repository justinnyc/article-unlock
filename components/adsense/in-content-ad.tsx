'use client';

import { useEffect, useState } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { cn } from '@/lib/utils';

interface InContentAdProps {
  adSlot: string;
  className?: string;
  label?: string;
  delay?: number;
}

export function InContentAd({ 
  adSlot, 
  className, 
  label = 'Advertisement',
  delay = 1000 
}: InContentAdProps) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Delay ad loading to improve initial page load performance
    const timer = setTimeout(() => {
      setShouldShow(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={cn('w-full max-w-2xl mx-auto my-8', className)}>
      <div className="text-xs text-gray-400 text-center mb-2">{label}</div>
      <div className="bg-white rounded-lg border border-gray-100 p-4">
        {shouldShow ? (
          <AdSenseUnit
            adSlot={adSlot}
            adFormat="auto"
            responsive={true}
            className="min-h-[250px]"
          />
        ) : (
          <div className="min-h-[250px] bg-gray-50 rounded-lg animate-pulse flex items-center justify-center">
            <div className="text-gray-400 text-sm">Loading advertisement...</div>
          </div>
        )}
      </div>
    </div>
  );
}