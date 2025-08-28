import { Metadata } from 'next';
import { MasterExtractionInterface } from '@/components/master-extraction-interface';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Master Article Extractor | Extract from 25+ News Sites',
  description: 'Advanced article extraction system with specialized handling for major news sites including NY Times, WSJ, Bloomberg, and more.',
};

export default function ExtractPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <MasterExtractionInterface />
      </div>
      <Footer />
    </main>
  );
}