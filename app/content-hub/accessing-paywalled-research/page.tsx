import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, Info } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'Complete Guide to Accessing Paywalled Research Papers | Article Unlocker',
  description: 'Learn legal methods to access paywalled research papers using institutional access, open repositories, preprint servers, and web archiving tools.',
  keywords: 'access paywalled research, research paper access, sci-hub alternatives, legal research access, open access research, academic paywalls',
  openGraph: {
    title: 'Complete Guide to Accessing Paywalled Research Papers',
    description: 'Learn legal methods to access paywalled research papers using institutional access, open repositories, preprint servers, and web archiving tools.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/accessing-paywalled-research',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/accessing-paywalled-research',
  },
};

export default function AccessingPaywalledResearchPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Accessing Paywalled Research', url: '/content-hub/accessing-paywalled-research' },
    ],
  };

  const articleData = {
    title: 'Complete Guide to Accessing Paywalled Research Papers',
    description: 'A comprehensive guide to legally accessing research papers behind paywalls using institutional access, open repositories, preprint servers, and web archiving tools.',
    author: 'Dr. Sarah Johnson',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/sarah-johnson',
    publishDate: '2025-01-15T09:00:00Z',
    modifiedDate: '2025-01-20T14:30:00Z',
    image: 'https://images.pexels.com/photos/159751/book-read-literature-pages-159751.jpeg',
    imageCaption: 'Research papers and academic journals',
    section: 'Research',
    tags: ['academic research', 'open access', 'institutional access', 'preprint servers'],
    wordCount: 2500,
  };

  const relatedArticles = [
    {
      id: 'academic-citation-archived',
      title: 'How to Properly Cite Archived Web Content in Academic Papers',
      excerpt: 'A comprehensive guide to citing archived web content in various academic citation styles, including APA, MLA, Chicago, and Harvard formats.',
      category: 'Academic',
      readingTime: 8,
    },
    {
      id: 'digital-preservation-importance',
      title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
      excerpt: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
      category: 'Digital Preservation',
      readingTime: 11,
    },
    {
      id: 'ethics-of-paywalls',
      title: 'The Ethics of Paywalls: A Balanced Perspective',
      excerpt: 'An exploration of the ethical considerations surrounding paywalls, including the need to support quality journalism while ensuring information access for educational and research purposes.',
      category: 'Ethics',
      readingTime: 10,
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
              <span>January 15, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>12 min read</span>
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
              Academic research papers are the foundation of scholarly knowledge, but accessing them can be challenging due to paywalls and subscription barriers. This comprehensive guide explores legitimate methods to access paywalled research papers for academic and educational purposes.
            </p>

            <h2>Understanding Academic Paywalls</h2>
            <p>
              Academic publishing has traditionally operated on a subscription model, where universities and research institutions pay significant fees to publishers for access to journals. Individual articles typically cost $30-50 for those without institutional access, creating barriers for independent researchers, students at smaller institutions, and the general public.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <div className="flex">
                <Info className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                <p className="text-blue-800 text-sm">
                  <strong>Key Fact:</strong> Academic publishers like Elsevier, Springer, and Wiley control much of the scholarly publishing market, with annual subscription packages for universities often costing millions of dollars.
                </p>
              </div>
            </div>

            <h2>Method 1: Institutional Access</h2>
            <p>
              The most straightforward way to access paywalled research is through institutional access. If you're affiliated with a university, research institution, or large public library, you likely have access to many subscription journals.
            </p>
            
            <h3>How to Use Institutional Access:</h3>
            <ul>
              <li>Log in through your institution's library portal</li>
              <li>Use your institution's VPN when off-campus</li>
              <li>Search for articles through your library's discovery service</li>
              <li>Use tools like Google Scholar while logged into your institutional account</li>
            </ul>
            
            <p>
              Even without current affiliation, many university libraries offer visitor access or limited alumni access to their digital collections.
            </p>

            <h2>Method 2: Open Access Repositories</h2>
            <p>
              Many researchers now deposit copies of their papers in open access repositories, making them freely available to everyone.
            </p>
            
            <h3>Popular Open Access Repositories:</h3>
            <ul>
              <li><strong>arXiv</strong> - For physics, mathematics, computer science, and related fields</li>
              <li><strong>PubMed Central</strong> - For biomedical and life sciences research</li>
              <li><strong>DOAJ (Directory of Open Access Journals)</strong> - A directory of open access journals across disciplines</li>
              <li><strong>Zenodo</strong> - A general-purpose open repository</li>
              <li><strong>Institutional repositories</strong> - Many universities maintain their own open repositories</li>
            </ul>

            <h2>Method 3: Preprint Servers</h2>
            <p>
              Preprints are early versions of research papers shared before formal peer review and publication. They often contain the same core findings as the final published versions.
            </p>
            
            <h3>Major Preprint Servers:</h3>
            <ul>
              <li><strong>bioRxiv</strong> - For biological sciences</li>
              <li><strong>medRxiv</strong> - For medical sciences</li>
              <li><strong>SocArXiv</strong> - For social sciences</li>
              <li><strong>PsyArXiv</strong> - For psychological sciences</li>
              <li><strong>ChemRxiv</strong> - For chemistry and related fields</li>
            </ul>

            <h2>Method 4: Contact the Authors Directly</h2>
            <p>
              Most researchers are happy to share their work when contacted directly. This approach not only gives you access to the paper but can also lead to valuable discussions and potential collaborations.
            </p>
            
            <h3>How to Request Papers from Authors:</h3>
            <ul>
              <li>Find the corresponding author's email from the paper abstract</li>
              <li>Send a polite, specific request explaining your research interest</li>
              <li>Use academic social networks like ResearchGate or Academia.edu</li>
              <li>Mention your own research or how you plan to use their work</li>
            </ul>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Pro Tip:</strong> When contacting authors, be specific about which paper you're requesting and briefly explain your research interest. Most researchers appreciate knowing their work is being read and used.
                </p>
              </div>
            </div>

            <h2>Method 5: Academic Social Networks</h2>
            <p>
              Platforms like ResearchGate and Academia.edu allow researchers to share their papers, often including those that would otherwise be behind paywalls.
            </p>
            
            <h3>Popular Academic Networks:</h3>
            <ul>
              <li><strong>ResearchGate</strong> - Popular across many scientific disciplines</li>
              <li><strong>Academia.edu</strong> - Widely used in humanities and social sciences</li>
              <li><strong>Mendeley</strong> - Combines reference management with networking</li>
            </ul>
            
            <p>
              While these platforms operate in a legal gray area regarding copyright, they're widely used by researchers themselves to share their work.
            </p>

            <h2>Method 6: Open Access Button and Unpaywall</h2>
            <p>
              These browser extensions automatically search for legally free versions of paywalled papers.
            </p>
            
            <h3>How They Work:</h3>
            <ul>
              <li>Install the browser extension (Open Access Button or Unpaywall)</li>
              <li>When you encounter a paywalled paper, the extension searches for open access versions</li>
              <li>If available, you'll see a link to the free version</li>
            </ul>
            
            <p>
              These tools only find legally available open access versions, making them completely legitimate for research use.
            </p>

            <h2>Method 7: Interlibrary Loan</h2>
            <p>
              If you have access to a library (public or academic), you can often request papers through interlibrary loan services, even if your library doesn't subscribe to the specific journal.
            </p>
            
            <h3>How to Use Interlibrary Loan:</h3>
            <ul>
              <li>Contact your local library's reference desk</li>
              <li>Provide the complete citation for the paper you need</li>
              <li>The library will request the paper from another institution</li>
              <li>You'll be notified when the paper is available (typically within days)</li>
            </ul>

            <h2>Method 8: Web Archives and Article Unlocker</h2>
            <p>
              Web archiving services like Article Unlocker can provide access to archived versions of research papers that were temporarily available or accessed through institutional subscriptions.
            </p>
            
            <h3>How to Use Web Archives:</h3>
            <ul>
              <li>Copy the URL of the paywalled research paper</li>
              <li>Use Article Unlocker to search for archived versions</li>
              <li>Access the paper through the archive if available</li>
            </ul>
            
            <p>
              This method works best for papers that have been previously accessed and archived, making it a valuable supplementary approach.
            </p>

            <h2>Ethical Considerations</h2>
            <p>
              When accessing research papers, it's important to consider ethical implications:
            </p>
            
            <ul>
              <li>Use content for personal research and educational purposes</li>
              <li>Properly cite all sources in your own work</li>
              <li>Consider supporting open access initiatives when possible</li>
              <li>Respect copyright laws and publisher policies</li>
              <li>If you regularly use content from specific journals, consider subscribing if financially feasible</li>
            </ul>

            <h2>The Future of Research Access</h2>
            <p>
              The academic publishing landscape is evolving, with growing momentum behind open access models:
            </p>
            
            <ul>
              <li><strong>Plan S</strong> - An initiative requiring research funded by public grants to be published in open access journals</li>
              <li><strong>Institutional open access policies</strong> - Many universities now require faculty to deposit papers in open repositories</li>
              <li><strong>Open access journals</strong> - Journals that make all content freely available, often funded by article processing charges</li>
              <li><strong>Transformative agreements</strong> - Deals between publishers and institutions that combine subscription access with open access publishing</li>
            </ul>

            <h2>Conclusion</h2>
            <p>
              Accessing paywalled research papers requires a multi-faceted approach. By combining institutional access, open repositories, author requests, and tools like Article Unlocker, researchers can ethically access the scholarly literature they need while supporting the transition to more open models of academic publishing.
            </p>
            
            <p>
              Remember that the goal of research is to advance knowledge, and reasonable access to scholarly literature is essential for this purpose. By using these methods responsibly and supporting open access initiatives, you contribute to a more accessible and equitable scholarly ecosystem.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-bold text-xl">SJ</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Digital Research Specialist</p>
                <p className="text-gray-500 text-sm">
                  Dr. Sarah Johnson is a digital research specialist with over 15 years of experience in academic publishing and open access advocacy. She has published extensively on research methodologies and information access.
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
            <Link href="/content-hub/ethics-of-paywalls">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub/journalists-archive-services">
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
            <h3 className="font-bold text-gray-900 mb-4">Additional Resources</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://doaj.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Directory of Open Access Journals (DOAJ)
                </a>
              </li>
              <li>
                <a 
                  href="https://www.openaire.eu/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  OpenAIRE - European Open Science Infrastructure
                </a>
              </li>
              <li>
                <a 
                  href="https://unpaywall.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Unpaywall Browser Extension
                </a>
              </li>
              <li>
                <a 
                  href="https://arxiv.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  arXiv Preprint Repository
                </a>
              </li>
              <li>
                <a 
                  href="https://www.researchgate.net/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  ResearchGate Academic Network
                </a>
              </li>
            </ul>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need to Access a Specific Research Paper?
            </h3>
            <p className="text-gray-600 mb-6">
              Try our Article Unlocker tool to check for archived versions of paywalled research papers.
            </p>
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <FileText className="h-4 w-4 mr-2" />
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