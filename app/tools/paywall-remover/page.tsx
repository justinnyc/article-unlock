import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { Archive, CheckCircle, Clock, Shield, TrendingUp, Zap, Globe, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Paywall Remover Tool - Works on 50+ News Sites | Article Archive',
  description: 'Our paywall remover tool works instantly on major news sites. Bypass paywalls on NYTimes, WSJ, Bloomberg, and 50+ other publications.',
  keywords: 'paywall remover, paywall bypass tool, free paywall remover, paywall bypass chrome, remove paywall, paywall blocker',
  openGraph: {
    title: 'Free Paywall Remover Tool - Works on 50+ News Sites',
    description: 'Our paywall remover tool works instantly on major news sites.',
    url: 'https://article-archive.app/tools/paywall-remover',
  },
  alternates: {
    canonical: 'https://article-archive.app/tools/paywall-remover',
  },
};

export default function PaywallRemoverToolPage() {
  const supportedSites = [
    { name: 'New York Times', domain: 'nytimes.com', difficulty: 'Hard', success: '95%' },
    { name: 'Wall Street Journal', domain: 'wsj.com', difficulty: 'Very Hard', success: '90%' },
    { name: 'Bloomberg', domain: 'bloomberg.com', difficulty: 'Hard', success: '92%' },
    { name: 'Washington Post', domain: 'washingtonpost.com', difficulty: 'Medium', success: '96%' },
    { name: 'The Atlantic', domain: 'theatlantic.com', difficulty: 'Medium', success: '98%' },
    { name: 'Medium', domain: 'medium.com', difficulty: 'Easy', success: '99%' },
    { name: 'Business Insider', domain: 'businessinsider.com', difficulty: 'Easy', success: '99%' },
    { name: 'Financial Times', domain: 'ft.com', difficulty: 'Very Hard', success: '88%' },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Free Paywall Remover
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
            The most comprehensive paywall removal tool. Works instantly on 50+ major news sites with intelligent routing and specialized extraction.
          </p>
          
          <div className="flex items-center justify-center text-sm text-gray-500 mb-8">
            <Globe className="h-4 w-4 mr-2 text-blue-600" />
            <span>50+ supported sites • No downloads • Works on all devices • 100% free</span>
          </div>

          {/* Tool stats */}
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">50+</div>
              <div className="text-sm text-gray-600">Sites</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">96%</div>
              <div className="text-sm text-gray-600">Success</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">2.1s</div>
              <div className="text-sm text-gray-600">Speed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">1M+</div>
              <div className="text-sm text-gray-600">Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            How Our Paywall Remover Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">1. Smart Detection</h3>
              <p className="text-gray-600 text-sm">
                Automatically identifies the website and selects the best bypass method
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Archive className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Archive Access</h3>
              <p className="text-gray-600 text-sm">
                Uses multiple archive services to find accessible versions
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Instant Extract</h3>
              <p className="text-gray-600 text-sm">
                Extracts and formats content for beautiful reading
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">4. Read Free</h3>
              <p className="text-gray-600 text-sm">
                Enjoy ad-free reading with optimized typography
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Supported Sites */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Supported News Sites
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {supportedSites.map((site, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{site.name}</h3>
                  <Badge 
                    className={`text-xs ${
                      site.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      site.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      site.difficulty === 'Hard' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}
                  >
                    {site.difficulty}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 mb-2">{site.domain}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Success Rate</span>
                  <span className="text-sm font-bold text-green-600">{site.success}</span>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-gray-600 mb-4">And 42+ more sites including:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                'Reuters', 'CNN', 'BBC', 'The Guardian', 'TechCrunch', 'Wired', 
                'Vanity Fair', 'New Yorker', 'Harvard Business Review', 'Foreign Policy'
              ].map((site, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {site}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Why Choose Our Paywall Remover?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <Shield className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Intelligent Routing</h3>
                  <p className="text-gray-600 text-sm">
                    Our AI automatically selects the best bypass method for each website, maximizing success rates.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Lightning Fast</h3>
                  <p className="text-gray-600 text-sm">
                    Average processing time of 2.1 seconds. No waiting, no complex steps.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Users className="h-6 w-6 text-purple-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Trusted by Millions</h3>
                  <p className="text-gray-600 text-sm">
                    Over 1 million users trust our tool for daily news reading.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Globe className="h-6 w-6 text-orange-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Universal Compatibility</h3>
                  <p className="text-gray-600 text-sm">
                    Works on all devices and browsers. No downloads or extensions required.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <TrendingUp className="h-6 w-6 text-red-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Constantly Updated</h3>
                  <p className="text-gray-600 text-sm">
                    Our algorithms adapt to paywall changes, maintaining high success rates.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">100% Free</h3>
                  <p className="text-gray-600 text-sm">
                    No hidden fees, no subscriptions. Completely free paywall removal tool.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Start Removing Paywalls Now
          </h2>
          <p className="text-gray-600 mb-8">
            Join millions who read news freely with our advanced paywall remover tool
          </p>
          <Link href="/">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg">
              <Zap className="h-5 w-5 mr-2" />
              Use Paywall Remover Free
            </Button>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Paywall Remover FAQ
          </h2>
          
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">How does the paywall remover work?</h3>
              <p className="text-gray-600 text-sm">
                Our tool uses multiple archive services and extraction methods to access cached versions of articles before paywalls are applied.
              </p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Is it safe to use?</h3>
              <p className="text-gray-600 text-sm">
                Yes, completely safe. We don't require downloads, personal information, or browser extensions. Everything works through our secure web interface.
              </p>
            </Card>
            
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-2">What's the success rate?</h3>
              <p className="text-gray-600 text-sm">
                Overall success rate is 96% across all supported sites. Success varies by publication, with easier sites like Medium at 99% and harder sites like WSJ at 90%.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}