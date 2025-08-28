import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | Article Archive',
  description: 'Read our terms of service for using the Article Archive service. Understand your rights and responsibilities when using our platform.',
};

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600">
            Last updated: January 2025
          </p>
        </div>

        {/* Terms Content */}
        <div className="max-w-4xl prose prose-gray">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              By accessing and using Article Archive ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Description of Service</h2>
            <p className="text-gray-600 mb-4">
              Article Archive is a web service that facilitates access to archived versions of web pages through archive.is. We provide a user-friendly interface to check for existing archives or create new ones for the purposes of research, preservation, and access to web content.
            </p>
            <p className="text-gray-600 mb-4">
              The Service is provided free of charge and is supported by advertising revenue.
            </p>
          </section>

          {/* Enhanced Content Creator Disclaimer Section */}
          <section className="mb-8 bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Content Creator Rights & Disclaimer</h2>
            <p className="text-gray-600 mb-4">
              This service facilitates access to archived versions of web content through archive.is. We do not host, modify, or claim ownership of any content. All intellectual property rights remain with the original creators. Users are encouraged to support content creators through official channels when possible.
            </p>
            <p className="text-gray-600 mb-4">
              <strong>Important:</strong> We respect the rights of content creators and publishers. This archiving service is provided for educational, research, and accessibility purposes. We encourage users to:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
              <li>Support quality journalism by subscribing to publications they regularly read</li>
              <li>Respect copyright and intellectual property rights</li>
              <li>Use archived content in accordance with fair use provisions</li>
              <li>Consider the impact on content creators and publishers</li>
            </ul>
            <p className="text-gray-600">
              If you are a content creator or publisher with concerns about your content being archived, please contact us to discuss your specific situation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptable Use</h2>
            <p className="text-gray-600 mb-4">You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>Attempt to circumvent rate limiting or security measures</li>
              <li>Submit malicious URLs or content intended to harm others</li>
              <li>Use automated tools to abuse the Service (except for legitimate research purposes)</li>
              <li>Violate any applicable local, state, national, or international law</li>
              <li>Interfere with or disrupt the Service or servers connected to the Service</li>
              <li>Attempt to gain unauthorized access to any portion of the Service</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Rate Limiting</h2>
            <p className="text-gray-600 mb-4">
              To ensure fair usage and prevent abuse, we implement rate limiting of 10 requests per minute per user. Users who exceed these limits may have their access temporarily restricted. If you need higher limits for legitimate research purposes, please contact us to discuss options.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              The Service itself, including its design, functionality, and original content, is owned by Article Archive and is protected by copyright and other intellectual property laws. However, we do not claim ownership of the archived content, which belongs to the original publishers and content creators.
            </p>
            <p className="text-gray-600 mb-4">
              Users are responsible for ensuring their use of archived content complies with applicable copyright laws and fair use provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
            <p className="text-gray-600 mb-4">
              Our Service relies on archive.is for archiving functionality. We are not affiliated with archive.is and do not control their service. Your use of archived content through archive.is is subject to their terms and conditions.
            </p>
            <p className="text-gray-600 mb-4">
              We may display advertisements from third-party networks. We are not responsible for the content of these advertisements or the practices of advertising partners.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimers</h2>
            <p className="text-gray-600 mb-4">
              The Service is provided "as is" without any representations or warranties, express or implied. We make no representations or warranties in relation to this Service or the information and materials provided through it.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>We do not guarantee that archived content will be available or accessible</li>
              <li>We do not warrant that the Service will be uninterrupted or error-free</li>
              <li>We are not responsible for the accuracy or completeness of archived content</li>
              <li>We do not control which websites can or cannot be archived</li>
              <li>Archived content may not reflect the current state of the original webpage</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              In no event shall Article Archive, its owners, employees, agents, or licensors be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service.
            </p>
            <p className="text-gray-600 mb-4">
              Our total liability to you for all claims arising from or relating to the Service shall not exceed the amount you paid to us in the past twelve months (which, for our free service, would be zero).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Copyright and DMCA</h2>
            <p className="text-gray-600 mb-4">
              We respect intellectual property rights. If you believe that content accessible through our Service infringes your copyright, please contact us with the following information:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Description of the copyrighted work claimed to be infringed</li>
              <li>Description of where the allegedly infringing material is located</li>
              <li>Your contact information</li>
              <li>A statement of good faith belief that the use is not authorized</li>
              <li>A statement of accuracy and authority to act on behalf of the copyright owner</li>
              <li>Your physical or electronic signature</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy</h2>
            <p className="text-gray-600 mb-4">
              Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices regarding the collection and use of your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
            <p className="text-gray-600 mb-4">
              We may terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
            <p className="text-gray-600 mb-4">
              You may discontinue using the Service at any time. Your recent search history stored locally in your browser can be cleared through your browser settings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
            <p className="text-gray-600 mb-4">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
            <p className="text-gray-600 mb-4">
              Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-600 mb-4">
              These Terms shall be interpreted and governed by the laws of the United States, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the Service shall be resolved in the courts of the United States.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <ul className="list-none text-gray-600 space-y-2">
              <li><strong>Email:</strong> legal@article-archive.app</li>
              <li><strong>Support:</strong> support@article-archive.app</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Severability</h2>
            <p className="text-gray-600 mb-4">
              If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}