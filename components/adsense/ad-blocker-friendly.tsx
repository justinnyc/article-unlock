'use client';
'use client';

import { useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Heart, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AdBlockerFriendly() {
  const [isMounted, setIsMounted] = useState(false);
  const [adBlockDetected, setAdBlockDetected] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const detectAdBlocker = () => {
      const testAd = document.createElement('div');
      testAd.innerHTML = '&nbsp;';
      testAd.className = 'adsbox adsbygoogle';
      testAd.style.position = 'absolute';
      testAd.style.left = '-999px';
      testAd.style.height = '1px';
      testAd.style.width = '1px';
      document.body.appendChild(testAd);
      
      setTimeout(() => {
        if (testAd.offsetHeight === 0 || testAd.offsetWidth === 0) {
          setAdBlockDetected(true);
          const dismissed = localStorage.getItem('adBlockerMessageDismissed');
          if (dismissed !== 'true') {
            setShowMessage(true);
          }
        }
        document.body.removeChild(testAd);
      }, 100);
    };

    detectAdBlocker();
  }, []);

  if (!isMounted) {
    return null;
  }

  if (!adBlockDetected || !showMessage) {
    return null;
  }

  const dismissMessage = () => {
    setShowMessage(false);
    localStorage.setItem('adBlockerMessageDismissed', 'true');
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm">
      <Alert className="border-blue-200 bg-blue-50 shadow-lg">
        <Heart className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-sm text-blue-800">
          <div className="space-y-3">
            <p>We noticed you're using an ad blocker. Our service is completely free thanks to ads!</p>
            <div className="flex flex-col gap-2">
              <Button
                size="sm"
                variant="outline"
                className="text-blue-600 border-blue-300 hover:bg-blue-100"
                onClick={() => window.open('https://buymeacoffee.com/articlearchive', '_blank')}
              >
                <Coffee className="w-3 h-3 mr-1" />
                Buy us a coffee
              </Button>
              <button 
                onClick={dismissMessage}
                className="text-xs text-blue-600 hover:text-blue-800 underline"
              >
                I understand, dismiss
              </button>
            </div>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}