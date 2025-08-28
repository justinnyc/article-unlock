import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Footer } from '@/components/footer';
import { ArrowLeft, Archive, Search, ExternalLink, Shield, Clock, Globe } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'How It Works | Article Unlocker - Free Paywall Bypass Guide',
  description: 'Learn how Article Unlocker bypasses paywalls using legitimate web archiving. Step-by-step guide to accessing articles from NYTimes, WSJ, Bloomberg and 50+ sites.',
  keywords: 'how paywall bypass works, article unlocker guide, web archiving, archive.is tutorial, bypass paywall tutorial, free article access guide',
  openGraph: {
    title: 'How Article Unlocker Works - Free Paywall Bypass Guide',
    description: 'Learn how our service bypasses paywalls using legitimate web archiving technology.',
    type: 'article',
    url: 'https://article-archive.app/how-it-works',
  },
  alternates: {
    canonical: 'https://article-archive.app/how-it-works',
  },
};

export default function HowItWorksPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'How It Works', url: '/how-it-works' },
    ],
  };

  const articleData = {
    title: 'How Article Unlocker Works - Complete Guide',
    description: 'Learn how our service bypasses paywalls using legitimate web archiving technology',
    author: 'Article Unlocker Team',
    publishDate: new Date().toISOString(),
    wordCount: 800,
    keywords: 'paywall bypass, web archiving, article access, tutorial',
  };

  return (
    <main className="min-h-screen bg-white">
      <StructuredData type="breadcrumb" data={breadcrumbData} />
      <StructuredData type="article" data={articleData} />
      <StructuredData type="howto" data={{}} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">How Article Unlocker Works</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Understand how our service provides free access to archived articles using legitimate web archiving technology.
          </p>
        </div>

        {/* Process Steps */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">The Archiving Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-blue-600" />
              </div>
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">1. URL Submission</h3>
              <p className="text-gray-600">
                You paste the URL of the article you want to read. We validate and sanitize the URL for security.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Archive className="h-8 w-8 text-blue-600" />
              </div>
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Archive Search</h3>
              <p className="text-gray-600">
                We first check if archive.is already has a cached version of the page to avoid unnecessary requests.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-blue-600" />
              </div>
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Access Archive</h3>
              <p className="text-gray-600">
                If an archive exists, you get instant access. If not, we create a new archive snapshot for you.
              </p>
            </Card>
          </div>
        </section>

        {/* About Archive.is */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">About Archive.is</h2>
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-4">What is Archive.is?</h3>
                <p className="text-gray-600 mb-4">
                  Archive.is (also known as archive.today) is a legitimate web archiving service that creates permanent snapshots of web pages. It's similar to the Internet Archive's Wayback Machine but focuses on creating immediate, unalterable copies of web content.
                </p>
                <p className="text-gray-600">
                  The service is widely used by researchers, journalists, and digital preservation specialists to preserve web content for historical and reference purposes.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3">Key Features:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <Globe className="h-4 w-4 mt-0.5 mr-2 text-blue-600 flex-shrink-0" />
                    Creates permanent, tamper-proof archives
                  </li>
                  <li className="flex items-start">
                    <Clock className="h-4 w-4 mt-0.5 mr-2 text-blue-600 flex-shrink-0" />
                    Instant archiving with timestamps
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 mt-0.5 mr-2 text-blue-600 flex-shrink-0" />
                    Bypasses paywalls as a side effect
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </section>

        {/* Legal Information */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Legal & Ethical Considerations</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-3">Legitimate Use</h3>
              <p className="text-gray-600 text-sm mb-4">
                Web archiving is a legitimate practice used for research, journalism, and digital preservation. Archive.is operates within legal boundaries as a preservation service.
              </p>
              <p className="text-gray-600 text-sm">
                The bypass of paywalls is an incidental effect of the archiving process, not the primary purpose of the service.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-3">Fair Use</h3>
              <p className="text-gray-600 text-sm mb-4">
                Using archived content typically falls under fair use provisions, especially for research, criticism, comment, news reporting, teaching, or scholarship.
              </p>
              <p className="text-gray-600 text-sm">
                We encourage users to support quality journalism by subscribing to publications they regularly read.
              </p>
            </Card>
          </div>
        </section>

        {/* Technical Details */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Technical Implementation</h2>
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Security Measures</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• URL validation and sanitization</li>
                  <li>• Rate limiting (10 requests per minute)</li>
                  <li>• Malicious domain blocking</li>
                  <li>• Input validation and error handling</li>
                  <li>• CORS protection</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Performance Features</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Check for existing archives first</li>
                  <li>• Optimized API calls to archive.is</li>
                  <li>• Local storage for recent searches</li>
                  <li>• Responsive design for all devices</li>
                  <li>• Fast loading with minimal overhead</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Try It?</h2>
          <p className="text-gray-600 mb-6">
            Start accessing archived articles right now. It's completely free and takes just seconds.
          </p>
          <Link href="/">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Archive className="h-5 w-5 mr-2" />
              Start Unlocking Articles
            </Button>
          </Link>
        </section>
      </div>

      <Footer />
    </main>
  );
}