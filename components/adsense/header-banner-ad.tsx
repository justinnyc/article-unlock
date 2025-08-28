'use client';
'use client';

import { useEffect, useState } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { cn } from '@/lib/utils';

interface HeaderBannerAdProps {
  adSlot: string;
  className?: string;
  label?: string;
}

export function HeaderBannerAd({ 
  adSlot, 
  className, 
  label = 'Advertisement' 
}: HeaderBannerAdProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className={cn('w-full bg-gray-50 border-b border-gray-100', className)}>
      <div className="container mx-auto px-4 py-2">
        <div className="text-xs text-gray-400 text-center mb-1">{label}</div>
        <div className="flex justify-center">
          {isClient ? (
            <AdSenseUnit
              adSlot={adSlot}
              adFormat="horizontal"
              adLayout="in-article"
              className="max-w-3xl w-full h-24"
              responsive={true}
            />
          ) : (
            <div className="max-w-3xl w-full h-24 bg-gray-100 rounded animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}