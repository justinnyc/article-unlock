'use client';

import { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DisclaimerTooltip() {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  const showTooltip = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(true);
    
    // Auto-collapse after 3 seconds
    const id = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
    setTimeoutId(id);
  };

  const hideTooltip = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [timeoutId]);

  return (
    <div className="relative">
      <button
        type="button"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onClick={showTooltip}
        className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center"
        aria-label="Content creator disclaimer"
      >
        <Info className="w-4 h-4" />
      </button>
      
      {isVisible && (
        <div 
          className={cn(
            "absolute bottom-full right-0 mb-2 w-64 p-3 bg-gray-800 text-white text-xs rounded-lg shadow-lg z-50",
            "transition-all duration-200 ease-in-out"
          )}
          style={{ fontSize: '11px' }}
        >
          <div className="relative">
            We respect content creators. This tool uses archive.is for accessibility. Consider supporting original publishers.
            
            {/* Arrow pointing down */}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        </div>
      )}
    </div>
  );
}