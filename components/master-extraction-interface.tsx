'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Loader2, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  BookOpen
} from 'lucide-react';
import { PaywallRouter } from '@/utils/paywall-router';
import { SiteIndicator } from '@/components/site-indicators';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface ExtractionAttempt {
  method: string;
  success: boolean;
  confidence?: number;
  wordCount?: number;
  error?: string;
}

interface ExtractionResult {
  success: boolean;
  confidence?: number;
  siteName?: string;
  paywallType?: string;
  extractionMethod?: string;
  content?: string;
  title?: string;
  author?: string;
  date?: string;
  wordCount?: number;
  extractionAttempts?: ExtractionAttempt[];
  fallbackOptions?: any[];
  requiresExternal?: boolean;
  externalUrl?: string;
  warning?: string;
}

export function MasterExtractionInterface() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [showAttempts, setShowAttempts] = useState(false);

  const handleExtract = async () => {
    if (!url.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Validate URL
      const validUrl = new URL(url.startsWith('http') ? url : `https://${url}`);
      const domain = validUrl.hostname.replace('www.', '');

      // Show site-specific loading message
      const siteInfo = PaywallRouter.getSiteInfo(validUrl.href);
      toast.loading(`Extracting ${siteInfo.name} article...`, { id: 'extraction' });

      const response = await fetch('/api/extract-master', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: validUrl.href })
      });

      const data = await response.json();
      setResult(data);

      if (data.success && !data.requiresExternal) {
        if (data.confidence >= 85) {
          // High confidence - show in reader
          sessionStorage.setItem(`article_content_${validUrl.href}`, JSON.stringify({
            title: data.title,
            content: data.content,
            author: data.author,
            publishDate: data.date,
            domain: domain,
            originalUrl: validUrl.href,
            extractionMethod: data.extractionMethod
          }));

          toast.success(`${data.siteName} article extracted successfully!`, { id: 'extraction' });
          
          // Navigate to reader
          setTimeout(() => {
            const encodedUrl = encodeURIComponent(validUrl.href);
            router.push(`/read/${encodedUrl}`);
          }, 1000);
        } else {
          toast.warning(`Partial content extracted (${data.confidence}% confidence)`, { id: 'extraction' });
        }
      } else if (data.requiresExternal) {
        toast.info('Opening in external archive service', { id: 'extraction' });
        window.open(data.externalUrl, '_blank');
      } else {
        toast.error('Extraction failed - showing alternatives', { id: 'extraction' });
      }

    } catch (error: any) {
      console.error('Extraction error:', error);
      toast.error('Invalid URL or extraction failed', { id: 'extraction' });
      setResult({
        success: false,
        fallbackOptions: [
          {
            service: 'RemovePaywall',
            url: `https://www.removepaywall.com/${url.replace(/^https?:\/\//, '')}`,
            description: 'Try this alternative service'
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const getDomain = () => {
    try {
      const validUrl = new URL(url.startsWith('http') ? url : `https://${url}`);
      return validUrl.hostname.replace('www.', '');
    } catch {
      return '';
    }
  };

  const domain = getDomain();
  const siteInfo = domain ? PaywallRouter.getSiteInfo(url) : null;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Master Article Extractor
        </h1>
        <p className="text-gray-600">
          Intelligent extraction for 25+ major news sites with specialized handling
        </p>
      </div>

      {/* Main Interface */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter article URL (e.g., nytimes.com, wsj.com, medium.com...)"
              className="flex-1"
              disabled={loading}
              onKeyPress={(e) => e.key === 'Enter' && handleExtract()}
            />
            <Button
              onClick={handleExtract}
              disabled={!url.trim() || loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Extracting...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Extract Article
                </>
              )}
            </Button>
          </div>

          {/* Site Detection */}
          {domain && siteInfo && (
            <SiteIndicator domain={domain} />
          )}
        </div>
      </Card>

      {/* Results */}
      {result && (
        <Card className="p-6">
          <div className="space-y-4">
            {/* Success Result */}
            {result.success && !result.requiresExternal && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-xl font-bold text-green-700">
                    Extraction Successful!
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {result.confidence}%
                    </div>
                    <div className="text-sm text-green-700">Confidence</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {result.wordCount}
                    </div>
                    <div className="text-sm text-blue-700">Words</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-lg font-bold text-purple-600">
                      {result.siteName}
                    </div>
                    <div className="text-sm text-purple-700">Source</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-lg font-bold text-orange-600">
                      {result.extractionMethod}
                    </div>
                    <div className="text-sm text-orange-700">Method</div>
                  </div>
                </div>

                {result.warning && (
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span className="text-yellow-800">{result.warning}</span>
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => {
                    const encodedUrl = encodeURIComponent(url);
                    router.push(`/read/${encodedUrl}`);
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Read in Beautiful Format
                </Button>
              </div>
            )}

            {/* External Service Required */}
            {result.requiresExternal && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-blue-700">
                    External Service Required
                  </h3>
                </div>
                <p className="text-gray-600">
                  This article requires viewing through an external archive service for best results.
                </p>
                <Button
                  onClick={() => window.open(result.externalUrl, '_blank')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Archive Service
                </Button>
              </div>
            )}

            {/* Failed Extraction */}
            {!result.success && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-bold text-red-700">
                    Extraction Failed
                  </h3>
                </div>

                {result.fallbackOptions && result.fallbackOptions.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold">Try these alternative services:</h4>
                    <div className="grid gap-3">
                      {result.fallbackOptions.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => window.open(option.url, '_blank')}
                          className="p-4 border rounded-lg hover:bg-gray-50 transition text-left"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-medium">{option.service}</h5>
                              <p className="text-sm text-gray-600">{option.description}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {option.confidence} Success Rate
                                </Badge>
                                {option.requiresCaptcha !== 'No' && (
                                  <Badge variant="outline" className="text-xs text-orange-600">
                                    May require CAPTCHA
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <ExternalLink className="w-5 h-5 text-gray-400" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Extraction Attempts Details */}
            {result.extractionAttempts && result.extractionAttempts.length > 0 && (
              <div className="space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAttempts(!showAttempts)}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {showAttempts ? 'Hide' : 'Show'} Extraction Details
                </Button>

                {showAttempts && (
                  <div className="grid gap-2">
                    {result.extractionAttempts.map((attempt, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          attempt.success 
                            ? 'border-green-200 bg-green-50' 
                            : 'border-red-200 bg-red-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {attempt.success ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span className="font-medium">{attempt.method}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            {attempt.confidence && (
                              <Badge variant="outline">
                                {attempt.confidence}% confidence
                              </Badge>
                            )}
                            {attempt.wordCount && (
                              <Badge variant="outline">
                                {attempt.wordCount} words
                              </Badge>
                            )}
                          </div>
                        </div>
                        {attempt.error && (
                          <p className="text-sm text-red-600 mt-1">{attempt.error}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Supported Sites */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Supported Sites</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {[
            'New York Times', 'Wall Street Journal', 'Financial Times', 'Washington Post',
            'The Atlantic', 'New Yorker', 'Wired', 'Medium',
            'Bloomberg', 'The Economist', 'Business Insider', 'Harvard Business Review',
            'Los Angeles Times', 'Chicago Tribune', 'Boston Globe', 'Miami Herald',
            'The Telegraph', 'The Times UK', 'Vanity Fair', 'Foreign Policy',
            'National Geographic', 'The New Republic', 'Barrons', 'And many more...'
          ].map((site, index) => (
            <div key={index} className="text-gray-600">
              • {site}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}