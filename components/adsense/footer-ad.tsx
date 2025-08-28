'use client';
'use client';

import { useEffect, useState } from 'react';
import { AdSenseUnit } from './adsense-unit';
import { cn } from '@/lib/utils';

interface FooterAdProps {
  adSlot: string;
  className?: string;
  label?: string;
}

export function FooterAd({ 
  adSlot, 
  className, 
  label = 'Advertisement' 
}: FooterAdProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className={cn('w-full bg-gray-50 border-t border-gray-100 py-4', className)}>
      <div className="container mx-auto px-4">
        <div className="text-xs text-gray-400 text-center mb-2">{label}</div>
        <div className="flex justify-center">
          {isClient ? (
            <AdSenseUnit
              adSlot={adSlot}
              adFormat="horizontal"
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