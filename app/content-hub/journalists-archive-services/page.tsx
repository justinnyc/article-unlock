import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, AlertTriangle, Search } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'How Journalists Use Archive Services for Fact-Checking | Article Unlocker',
  description: 'Learn how professional journalists use web archives like the Wayback Machine and archive.is to verify sources, track changes to online content, and maintain accountability in reporting.',
  keywords: 'journalism fact-checking, web archives journalism, wayback machine reporting, digital verification, source tracking, journalism tools',
  openGraph: {
    title: 'How Journalists Use Archive Services for Fact-Checking',
    description: 'Learn how professional journalists use web archives for verification and accountability in reporting.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/journalists-archive-services',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/journalists-archive-services',
  },
};

export default function JournalistsArchiveServicesPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Journalists Archive Services', url: '/content-hub/journalists-archive-services' },
    ],
  };

  const articleData = {
    title: 'How Journalists Use Archive Services for Fact-Checking',
    description: 'Learn how professional journalists use web archives like the Wayback Machine and archive.is to verify sources, track changes to online content, and maintain accountability in reporting.',
    author: 'Michael Rivera',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/michael-rivera',
    publishDate: '2025-01-20T10:00:00Z',
    modifiedDate: '2025-01-22T15:30:00Z',
    image: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg',
    imageCaption: 'Journalist working at computer',
    section: 'Journalism',
    tags: ['journalism', 'fact-checking', 'wayback machine', 'digital verification'],
    wordCount: 2200,
  };

  const relatedArticles = [
    {
      id: 'ethics-of-paywalls',
      title: 'The Ethics of Paywalls: A Balanced Perspective',
      excerpt: 'An exploration of the ethical considerations surrounding paywalls, including the need to support quality journalism while ensuring information access for educational and research purposes.',
      category: 'Ethics',
      readingTime: 10,
    },
    {
      id: 'digital-preservation-importance',
      title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
      excerpt: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
      category: 'Digital Preservation',
      readingTime: 11,
    },
    {
      id: 'future-of-news-access',
      title: 'The Future of News Access: Trends and Predictions',
      excerpt: 'An analysis of emerging trends in digital news access, including evolving paywall models, blockchain-based micropayments, and the role of aggregators and archives.',
      category: 'Future Trends',
      readingTime: 13,
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <StructuredData type="breadcrumb" data={breadcrumbData} />
      <StructuredData type="article" data={articleData} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Navigation */}
        <div className="mb-8">
          <Link href="/content-hub">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Content Hub
            </Button>
          </Link>
        </div>

        {/* Article Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <Badge className="mb-4 bg-blue-600">{articleData.section}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            {articleData.title}
          </h1>
          
          <div className="flex items-center text-gray-600 mb-6">
            <div className="flex items-center mr-6">
              <User className="h-4 w-4 mr-2" />
              <span>{articleData.author}</span>
            </div>
            <div className="flex items-center mr-6">
              <Calendar className="h-4 w-4 mr-2" />
              <span>January 20, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>8 min read</span>
            </div>
          </div>
          
          <div className="relative h-80 mb-8 rounded-xl overflow-hidden">
            <img 
              src={articleData.image} 
              alt={articleData.imageCaption}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="prose prose-lg max-w-none">
            <p className="lead">
              In the fast-paced world of digital journalism, web content can change or disappear in an instant. Professional journalists increasingly rely on web archiving services to verify sources, track changes to online content, and maintain accountability in their reporting. This article explores how these tools have become essential for modern journalistic fact-checking.
            </p>

            <h2>The Challenge of Digital Impermanence</h2>
            <p>
              Unlike print media, digital content can be altered or removed without a trace. Websites update, delete, or modify content regularly, creating significant challenges for journalists who need to:
            </p>
            
            <ul>
              <li>Verify that a statement was actually made</li>
              <li>Track how messaging has changed over time</li>
              <li>Preserve evidence of claims that might later be retracted</li>
              <li>Combat "link rot" in their own reporting</li>
            </ul>
            
            <p>
              This digital impermanence creates a significant challenge for journalistic integrity and fact-checking. Web archives have emerged as a critical solution to this problem.
            </p>

            <h2>Key Web Archiving Tools for Journalists</h2>
            
            <h3>1. The Internet Archive's Wayback Machine</h3>
            <p>
              The Wayback Machine is the most comprehensive web archive, with over 700 billion web pages saved since 1996. Journalists use it to:
            </p>
            <ul>
              <li>Access historical versions of websites</li>
              <li>Verify past statements and claims</li>
              <li>Track changes to official websites over time</li>
              <li>Recover content that has been removed</li>
            </ul>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                <p className="text-blue-800 text-sm">
                  <strong>Journalist Tip:</strong> The Wayback Machine's "Changes" feature allows you to compare different versions of the same page side by side, making it easy to spot subtle alterations to messaging.
                </p>
              </div>
            </div>

            <h3>2. Archive.is (Archive.today)</h3>
            <p>
              Archive.is creates on-demand snapshots of web pages with high fidelity. Journalists value it for:
            </p>
            <ul>
              <li>Creating immediate archives of breaking news</li>
              <li>Capturing pages that block the Wayback Machine</li>
              <li>Preserving exact visual layout and formatting</li>
              <li>Creating permanent, unalterable records</li>
            </ul>
            
            <p>
              Unlike the Wayback Machine, Archive.is creates snapshots on demand and often captures dynamic content more effectively.
            </p>

            <h3>3. Article Unlocker and Similar Tools</h3>
            <p>
              Services like Article Unlocker help journalists access archived versions of content that may be behind paywalls or otherwise restricted. These tools are valuable for:
            </p>
            <ul>
              <li>Accessing sources for fact-checking</li>
              <li>Reviewing competitor reporting</li>
              <li>Researching historical coverage of topics</li>
              <li>Verifying quotes and statements from paywalled sources</li>
            </ul>

            <h2>Journalistic Applications of Web Archives</h2>
            
            <h3>Fact-Checking Political Statements</h3>
            <p>
              Political figures and organizations frequently update their websites to align with evolving positions. Journalists use web archives to:
            </p>
            <ul>
              <li>Document position changes on policy issues</li>
              <li>Verify past statements that may have been removed</li>
              <li>Compare current messaging with historical claims</li>
              <li>Hold public figures accountable for their digital record</li>
            </ul>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6">
              <div className="flex">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2 flex-shrink-0" />
                <p className="text-yellow-800 text-sm">
                  <strong>Important Note:</strong> When using archived content for reporting, always verify the authenticity of the archive and cross-reference with other sources when possible. While rare, web archives can be manipulated or may contain errors.
                </p>
              </div>
            </div>

            <h3>Tracking Corporate Accountability</h3>
            <p>
              Companies often update their terms of service, privacy policies, or public statements without notice. Journalists use archives to:
            </p>
            <ul>
              <li>Document changes to corporate policies</li>
              <li>Track evolving corporate messaging during crises</li>
              <li>Verify past claims made by companies</li>
              <li>Investigate discrepancies between past and present statements</li>
            </ul>

            <h3>Preserving Evidence in Fast-Moving Stories</h3>
            <p>
              During breaking news situations, content can change rapidly or disappear entirely. Journalists routinely:
            </p>
            <ul>
              <li>Archive social media posts that might be deleted</li>
              <li>Preserve early versions of developing news stories</li>
              <li>Capture screenshots and archives of controversial content</li>
              <li>Create records of online activity that might become evidence</li>
            </ul>

            <h2>Best Practices for Journalists</h2>
            
            <h3>Proactive Archiving</h3>
            <p>
              Rather than relying on existing archives, many journalists now proactively archive content they may need later:
            </p>
            <ul>
              <li>Archive important sources at the time of discovery</li>
              <li>Create regular archives of key websites being monitored</li>
              <li>Use multiple archiving services for redundancy</li>
              <li>Maintain local copies of particularly crucial evidence</li>
            </ul>

            <h3>Verification and Citation</h3>
            <p>
              When using archived content in reporting, journalists should:
            </p>
            <ul>
              <li>Verify the authenticity of the archived content</li>
              <li>Include both the original URL and the archive URL in citations</li>
              <li>Note the date of the archived version being referenced</li>
              <li>Explain any discrepancies between current and archived versions</li>
            </ul>
            
            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Citation Format:</strong> When citing archived content, use this format: Author, "Title," Publication, original publication date, accessed via [Archive Service] on [access date], [archive URL].
                </p>
              </div>
            </div>

            <h3>Legal and Ethical Considerations</h3>
            <p>
              Journalists should be aware of several important considerations when using web archives:
            </p>
            <ul>
              <li>Archives are generally considered admissible evidence in reporting</li>
              <li>Content removed for legal reasons (court orders, etc.) requires special care</li>
              <li>Privacy concerns may arise when archiving personal information</li>
              <li>Some archives may not capture content behind login screens</li>
            </ul>

            <h2>Case Studies: Archives in Investigative Journalism</h2>
            
            <h3>The Panama Papers Investigation</h3>
            <p>
              During the Panama Papers investigation, journalists used web archives to track changes to corporate websites and statements as the story broke, preserving evidence that was later removed or modified.
            </p>

            <h3>Political Accountability Reporting</h3>
            <p>
              In political reporting, archives have been instrumental in documenting position changes, deleted tweets, and website updates that political figures later denied making.
            </p>

            <h3>Corporate Crisis Coverage</h3>
            <p>
              When covering corporate scandals, journalists have used archives to document how company messaging evolved, often contradicting earlier statements that were removed from official websites.
            </p>

            <h2>The Future of Digital Verification</h2>
            <p>
              As digital manipulation becomes more sophisticated, journalists are developing new verification techniques:
            </p>
            <ul>
              <li>Blockchain-based verification of digital content</li>
              <li>Multiple independent archives for cross-verification</li>
              <li>AI tools to detect manipulated archives</li>
              <li>Collaborative verification networks among news organizations</li>
            </ul>

            <h2>Conclusion</h2>
            <p>
              Web archives have become indispensable tools for modern journalism, enabling fact-checking, accountability reporting, and preservation of the digital historical record. As online content becomes increasingly ephemeral, these services play a crucial role in maintaining the integrity of digital journalism.
            </p>
            
            <p>
              For journalists, developing skills in using web archives effectively is now as essential as traditional reporting techniques. By incorporating these tools into regular workflows, journalists can better serve their fundamental mission: providing accurate, verifiable information to the public.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-bold text-xl">MR</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Investigative Journalist</p>
                <p className="text-gray-500 text-sm">
                  Michael Rivera is an award-winning investigative journalist with over a decade of experience in digital verification and fact-checking. He has conducted workshops on digital forensics for major news organizations and teaches journalism at Columbia University.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Share and Navigation */}
        <div className="max-w-3xl mx-auto mb-12 flex items-center justify-between">
          <Button variant="outline" className="text-blue-600">
            <Share2 className="h-4 w-4 mr-2" />
            Share Article
          </Button>
          
          <div className="flex items-center gap-4">
            <Link href="/content-hub/accessing-paywalled-research">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub/ethics-of-paywalls">
              <Button variant="outline" className="text-gray-600">
                Next Article
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedArticles.map((article) => (
              <Card key={article.id} className="p-6 hover:shadow-md transition-shadow">
                <Badge className="mb-3">{article.category}</Badge>
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{article.readingTime} min read</span>
                  </div>
                  <Link href={`/content-hub/${article.id}`}>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      Read More
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Resources Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-6 bg-gray-50">
            <h3 className="font-bold text-gray-900 mb-4">Journalism Resources</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://web.archive.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Internet Archive Wayback Machine
                </a>
              </li>
              <li>
                <a 
                  href="https://archive.is/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Archive.is
                </a>
              </li>
              <li>
                <a 
                  href="https://www.bellingcat.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Bellingcat's Digital Verification Guides
                </a>
              </li>
              <li>
                <a 
                  href="https://firstdraftnews.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  First Draft - Digital Verification Resources
                </a>
              </li>
              <li>
                <a 
                  href="https://gijn.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Global Investigative Journalism Network
                </a>
              </li>
            </ul>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need to Archive Content for Journalistic Research?
            </h3>
            <p className="text-gray-600 mb-6">
              Try our Article Unlocker tool to create and access archived versions of web content.
            </p>
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Search className="h-4 w-4 mr-2" />
                Try Article Unlocker
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
}