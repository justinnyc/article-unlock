import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Article Archive',
  description: 'Learn how we protect your privacy while using our article archiving service. We respect your data and maintain transparent privacy practices.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">
            Last updated: January 2025
          </p>
        </div>

        {/* Privacy Policy Content */}
        <div className="max-w-4xl prose prose-gray">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At Article Archive, we are committed to protecting your privacy and maintaining transparency about how we collect, use, and protect your information. This Privacy Policy explains our practices regarding data collection and usage when you use our article archiving service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Information You Provide</h3>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
              <li>URLs of articles you want to archive</li>
              <li>Email addresses if you subscribe to our newsletter (optional)</li>
              <li>Communications you send to us for support or feedback</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Information Automatically Collected</h3>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
              <li>IP address (for rate limiting and security)</li>
              <li>Browser type and version</li>
              <li>Device information and screen size</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website information</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Storage</h3>
            <p className="text-gray-600 mb-4">
              We store your recent search history locally in your browser using localStorage. This data never leaves your device and is only used to show you your recent searches for convenience.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>To provide and maintain our archiving service</li>
              <li>To process your archive requests through archive.is</li>
              <li>To implement rate limiting and prevent abuse</li>
              <li>To analyze usage patterns and improve our service</li>
              <li>To send newsletters if you've subscribed (you can unsubscribe anytime)</li>
              <li>To respond to your support requests and communications</li>
              <li>To comply with legal obligations and protect our rights</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
            <p className="text-gray-600 mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties, except in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Archive.is:</strong> We share submitted URLs with archive.is to create archives</li>
              <li><strong>Service Providers:</strong> We may use third-party services for analytics, hosting, and email delivery</li>
              <li><strong>Legal Requirements:</strong> We may disclose information if required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> Information may be transferred in connection with a merger or acquisition</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate security measures to protect your information against unauthorized access, alteration, disclosure, or destruction:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>HTTPS encryption for all data transmission</li>
              <li>Input validation and sanitization</li>
              <li>Rate limiting to prevent abuse</li>
              <li>Regular security assessments and updates</li>
              <li>Minimal data collection and retention</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
            <p className="text-gray-600 mb-4">
              We use minimal tracking technologies:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
              <li><strong>Analytics:</strong> We may use analytics services to understand site usage</li>
              <li><strong>Local Storage:</strong> Used to store your recent searches locally</li>
              <li><strong>Advertising:</strong> Our advertising partners may use cookies for ad personalization</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-600 mb-4">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Access:</strong> Request information about data we have about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
              <li><strong>Opt-out:</strong> Unsubscribe from newsletters or marketing communications</li>
              <li><strong>Browser Controls:</strong> Clear local storage through your browser settings</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
            <p className="text-gray-600 mb-4">
              Our service relies on and may integrate with third-party services:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Archive.is:</strong> We submit URLs to archive.is for archiving (see their privacy policy)</li>
              <li><strong>Advertising Networks:</strong> We display ads from third-party networks</li>
              <li><strong>Analytics Services:</strong> We may use analytics to understand site usage</li>
              <li><strong>CDN and Hosting:</strong> Our site is hosted on third-party infrastructure</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
            <p className="text-gray-600 mb-4">
              Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">International Users</h2>
            <p className="text-gray-600 mb-4">
              If you are accessing our service from outside the United States, please be aware that your information may be transferred to, stored, and processed in the United States where our servers are located and our service provider operates.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
            <p className="text-gray-600 mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <ul className="list-none text-gray-600 space-y-2">
              <li><strong>Email:</strong> privacy@article-archive.app</li>
              <li><strong>Support:</strong> support@article-archive.app</li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}