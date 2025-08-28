'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Facebook, MessageCircle, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

interface ShareDropdownProps {
  articleUrl: string;
  onClose: () => void;
}

// Twitter/X Icon Component
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export function ShareDropdown({ articleUrl, onClose }: ShareDropdownProps) {
  const [copied, setCopied] = useState(false);

  const shareOnFacebook = () => {
    const shareUrl = `${window.location.origin}?ref=fb&article=${encodeURIComponent(articleUrl)}`;
    const shareText = "I just unlocked this article for free! 📖 Check it out:";
    const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
    
    window.open(fbShareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
    onClose();
    
    // Track sharing event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'share', {
        method: 'facebook',
        content_type: 'article',
        item_id: articleUrl
      });
    }
  };

  const shareOnTwitter = () => {
    const shareUrl = `${window.location.origin}?ref=twitter&article=${encodeURIComponent(articleUrl)}`;
    const shareText = "Just unlocked this article for free! 📖 No more paywalls 🚫💰";
    const hashtags = "FreeArticles,NoPaywalls";
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}&hashtags=${hashtags}`;
    
    window.open(twitterUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
    onClose();
    
    // Track sharing event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'share', {
        method: 'twitter',
        content_type: 'article',
        item_id: articleUrl
      });
    }
  };

  const shareOnWhatsApp = () => {
    const shareUrl = `${window.location.origin}?ref=whatsapp&article=${encodeURIComponent(articleUrl)}`;
    const shareText = `🔓 Just unlocked this article for free!\n\n📖 ${articleUrl}\n\n✨ Try it yourself: ${shareUrl}\n\nNo more paywalls! 🚫💰`;
    
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    let whatsappUrl;
    if (isMobile) {
      // Use WhatsApp mobile app protocol
      whatsappUrl = `whatsapp://send?text=${encodeURIComponent(shareText)}`;
    } else {
      // Use WhatsApp Web
      whatsappUrl = `https://web.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    }
    
    window.open(whatsappUrl, '_blank');
    onClose();
    
    // Track sharing event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'share', {
        method: 'whatsapp',
        content_type: 'article',
        item_id: articleUrl
      });
    }
  };

  const copyLink = async () => {
    const shareUrl = `${window.location.origin}?ref=copy&article=${encodeURIComponent(articleUrl)}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 1500);
      
      // Track sharing event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'share', {
          method: 'copy_link',
          content_type: 'article',
          item_id: articleUrl
        });
      }
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Dropdown */}
      <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
        <div className="p-2 space-y-1">
          <Button
            onClick={shareOnFacebook}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-blue-600 hover:bg-blue-50"
          >
            <Facebook className="w-4 h-4 mr-2" />
            Facebook
          </Button>
          
          <Button
            onClick={shareOnWhatsApp}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-green-600 hover:bg-green-50"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
          
          <Button
            onClick={shareOnTwitter}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-gray-900 hover:bg-gray-50"
          >
            <TwitterIcon className="w-4 h-4 mr-2" />
            X (Twitter)
          </Button>
          
          <Button
            onClick={copyLink}
            variant="ghost"
            size="sm"
            className="w-full justify-start text-gray-600 hover:bg-gray-50"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Link
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}