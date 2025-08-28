import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/footer';
import { ArrowLeft } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'FAQ | Article Unlocker - Frequently Asked Questions',
  description: 'Find answers to common questions about Article Unlocker, legality, supported websites, and how to bypass paywalls safely and legally.',
  keywords: 'article unlocker faq, paywall bypass questions, is paywall bypass legal, supported news sites, free article access help',
  openGraph: {
    title: 'FAQ - Article Unlocker Frequently Asked Questions',
    description: 'Get answers to common questions about our paywall bypass service.',
    type: 'article',
    url: 'https://article-archive.app/faq',
  },
  alternates: {
    canonical: 'https://article-archive.app/faq',
  },
};

export default function FAQPage() {
  const faqs = [
    {
      question: "Is this paywall bypass service legal?",
      answer: "Yes, our service is legal. We use archive.is, a legitimate web archiving service that creates permanent snapshots of web pages for preservation purposes. Web archiving is a recognized practice used by libraries, researchers, and institutions worldwide. The ability to access content without paywalls is an incidental effect of the archiving process, not its primary purpose."
    },
    {
      question: "Which websites are supported?",
      answer: "Our service works with 50+ major news sites including New York Times, Wall Street Journal, Bloomberg, Washington Post, The Atlantic, Wired, Medium, Business Insider, and many more. We support most websites that allow archiving. Some websites may block archiving through technical measures, and we respect those limitations."
    },
    {
      question: "Why should I use this instead of subscribing?",
      answer: "Our service is designed for occasional access to articles, research purposes, or when you encounter a paywall for content you need immediately. We actually encourage supporting quality journalism by subscribing to publications you read regularly. This service is best used as a research tool or for accessing occasional articles from various sources."
    },
    {
      question: "How fast is the archiving process?",
      answer: "If an archive already exists, access is instant. Creating a new archive typically takes 10-30 seconds, depending on the website's loading time and server response. Some complex pages or slow websites may take longer. We show a loading indicator during the process to keep you informed."
    },
    {
      question: "Do you store the articles?",
      answer: "No, we don't store any articles. We simply facilitate access to archive.is, which handles all the storage and preservation. When you submit a URL, we either find an existing archive or request archive.is to create a new one. All content is stored on archive.is servers, not ours."
    },
    {
      question: "Is there a limit to how many articles I can unlock?",
      answer: "We implement rate limiting of 10 requests per minute per user to prevent abuse and ensure fair usage for everyone. This should be sufficient for normal reading patterns. If you need higher limits for research purposes, please contact us to discuss options."
    },
    {
      question: "What if an article fails to unlock?",
      answer: "Some websites may block archiving through technical measures or anti-bot protection. If archiving fails, we'll show an error message explaining the issue and provide alternative services to try. You can also try again later or check if the website is temporarily experiencing issues."
    },
    {
      question: "How do you make money if the service is free?",
      answer: "We display non-intrusive advertisements to cover our operational costs. The ads are clearly marked and placed strategically to not interfere with your reading experience. We may also offer premium features in the future, such as faster processing and ad-free experience, but the core service will always remain free."
    },
    {
      question: "Can I use this on mobile devices?",
      answer: "Yes! Our website is fully responsive and works great on all devices including smartphones and tablets. The interface adapts to your screen size for optimal usability. You can bookmark our site to your home screen for quick access."
    },
    {
      question: "Do you track my reading habits?",
      answer: "We respect your privacy. We only store recent searches locally in your browser for your convenience - this data never leaves your device. We use basic analytics to understand general usage patterns and improve the service, but we don't track individual reading habits or create user profiles."
    },
    {
      question: "What about social media posts or videos?",
      answer: "Archive.is works best with text-based web content like articles and blog posts. Social media posts, videos, and interactive content may not archive completely or correctly. The service is optimized for preserving static web pages rather than dynamic or multimedia content."
    },
    {
      question: "Can publishers block their content from being archived?",
      answer: "Yes, website owners can implement technical measures to prevent archiving, and we respect these restrictions. Publishers can use robots.txt files, anti-bot measures, or other technical solutions to block archiving services. We don't attempt to circumvent such measures."
    }
  ];

  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'FAQ', url: '/faq' },
    ],
  };

  const faqData = {
    faqs: faqs,
  };

  const articleData = {
    title: 'Article Unlocker FAQ - Frequently Asked Questions',
    description: 'Comprehensive answers to common questions about our paywall bypass service',
    author: 'Article Unlocker Support Team',
    publishDate: new Date().toISOString(),
    wordCount: 1200,
    keywords: 'FAQ, paywall bypass, article unlocker, questions, help',
  };

  return (
    <main className="min-h-screen bg-white">
      <StructuredData type="breadcrumb" data={breadcrumbData} />
      <StructuredData type="faq" data={faqData} />
      <StructuredData type="article" data={articleData} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Find answers to common questions about our article unlocking service, legality, and how it works.
          </p>
        </div>

        {/* FAQ Section */}
        <section className="mb-16 max-w-4xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Contact Section */}
        <section className="bg-gray-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? We're here to help with any questions about our service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" asChild>
              <a href="mailto:support@article-archive.app">
                Email Support
              </a>
            </Button>
            <Button asChild>
              <Link href="/">
                Try the Service
              </Link>
            </Button>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}