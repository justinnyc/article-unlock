'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, ExternalLink, Trash2, Archive, Share2, Facebook, MessageCircle, Copy, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { SmartServiceSelector } from '@/components/smart-service-selector';
import { ShareDropdown } from '@/components/share-dropdown';
import { ClientOnly } from '@/components/client-only';
import { api } from '@/utils/api-client';
import { errorHandler } from '@/utils/error-handler';
import { GracefulDegradation } from '@/components/graceful-degradation';
import { RecentSearchesFallback } from '@/components/error-fallbacks';

// Twitter/X Icon Component
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

interface RecentSearch {
  id: string;
  url: string;
  timestamp: string;
}

export function RecentSearches() {
  return (
    <GracefulDegradation
      fallback={<RecentSearchesFallback />}
      errorMessage="Recent searches temporarily unavailable"
    >
      <ClientOnly fallback={<div className="h-32" />}>
        <RecentSearchesContent />
      </ClientOnly>
    </GracefulDegradation>
  );
}

function RecentSearchesContent() {
  const [searches, setSearches] = useState<RecentSearch[]>([]);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [shareDropdownOpen, setShareDropdownOpen] = useState<string | null>(null);

  useEffect(() => {
    const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    setSearches(recentSearches);
  }, []);

  const clearSearches = () => {
    localStorage.removeItem('recentSearches');
    setSearches([]);
  };

  const removeSearch = (id: string) => {
    const updated = searches.filter(search => search.id !== id);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
    setSearches(updated);
  };

  const handleOpenArticle = async (url: string) => {
    setIsLoading(url);
    
    try {
      // Use our smart unlock API to get the best service
      const response = await api.post('/api/unlock', { url });
      
      if (response.success) {
        if (response.archivedUrl) {
          // Found existing archive - open directly
          window.open(response.archivedUrl, '_blank');
        } else if (response.services) {
          // Show service selection modal
          setServices(response.services);
          setCurrentUrl(url);
          setShowServiceModal(true);
        }
      } else {
        // Fallback: Try multiple direct approaches
        const fallbackUrls = [
          `https://12ft.io/${url}`, // Try 12ft.io first
          `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`, // Google Cache
          `https://web.archive.org/web/*/${url}` // Wayback Machine
        ];
        
        // Open the first fallback
        window.open(fallbackUrls[0], '_blank');
      }
    } catch (apiError: any) {
      // Handle error through centralized error handler
      errorHandler.handleError(apiError, {
        action: 'open_recent_article',
        component: 'RecentSearches',
        url
      }, true);
      
      // Fallback to 12ft.io
      const fallbackUrl = `https://12ft.io/${url}`;
      window.open(fallbackUrl, '_blank');
    } finally {
      setIsLoading(null);
    }
  };

  const handleServiceSelection = (service: any) => {
    // Open the selected service
    window.open(service.url, '_blank');
    setShowServiceModal(false);
    setCurrentUrl('');
  };

  const handleShare = (searchId: string) => {
    setShareDropdownOpen(shareDropdownOpen === searchId ? null : searchId);
  };

  if (searches.length === 0) {
    return null;
  }

  return (
    <>
      {/* Smart Service Selection Modal */}
      {showServiceModal && (
        <SmartServiceSelector
          services={services}
          url={currentUrl}
          onServiceSelect={handleServiceSelection}
          onClose={() => {
            setShowServiceModal(false);
            setCurrentUrl('');
          }}
        />
      )}

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-gray-600 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Recent Searches</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearSearches}
              className="text-gray-600 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          </div>

          <div className="grid gap-4">
            {searches.map((search) => {
              const domain = new URL(search.url).hostname;
              const isCurrentlyLoading = isLoading === search.url;
              const isShareOpen = shareDropdownOpen === search.id;
              
              return (
                <Card key={search.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {domain}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {search.url}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDistanceToNow(new Date(search.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleOpenArticle(search.url)}
                        disabled={isCurrentlyLoading}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      >
                        {isCurrentlyLoading ? (
                          <>
                            <div className="animate-spin w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full mr-1"></div>
                            Finding...
                          </>
                        ) : (
                          <>
                            <Archive className="h-3 w-3 mr-1" />
                            Open
                          </>
                        )}
                      </Button>
                      
                      {/* Share Button with Dropdown */}
                      <div className="relative">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleShare(search.id)}
                          className="text-green-600 border-green-200 hover:bg-green-50"
                        >
                          <Share2 className="h-3 w-3 mr-1" />
                          Share
                        </Button>
                        
                        {/* Share Dropdown */}
                        {isShareOpen && (
                          <ShareDropdown
                            articleUrl={search.url}
                            onClose={() => setShareDropdownOpen(null)}
                          />
                        )}
                      </div>
                      
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeSearch(search.id)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Helpful tip */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              💡 <strong>Tip:</strong> We automatically find the best archive service for each article. 
              If one doesn't work, we\'ll show you alternatives! Share articles with friends who might need them.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}