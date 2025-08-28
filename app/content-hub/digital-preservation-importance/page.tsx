import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, AlertTriangle, Archive, Link2, History, Heart } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'Why Digital Preservation Matters in the Age of Disappearing Content | Article Unlocker',
  description: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
  keywords: 'digital preservation, web archiving, link rot, content disappearance, digital history, web permanence, internet archive, digital heritage',
  openGraph: {
    title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
    description: 'Learn why preserving digital content is crucial for research, history, and accountability.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/digital-preservation-importance',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/digital-preservation-importance',
  },
};

export default function DigitalPreservationImportancePage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Digital Preservation Importance', url: '/content-hub/digital-preservation-importance' },
    ],
  };

  const articleData = {
    title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
    description: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
    author: 'Dr. Robert Kim',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/robert-kim',
    publishDate: '2025-02-10T10:00:00Z',
    modifiedDate: '2025-02-15T14:30:00Z',
    image: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg',
    imageCaption: 'Digital preservation concept',
    section: 'Digital Preservation',
    tags: ['digital preservation', 'link rot', 'web archiving', 'digital history'],
    wordCount: 2400,
  };

  const relatedArticles = [
    {
      id: 'top-archive-services',
      title: 'Top 10 Archive Services for Researchers',
      excerpt: 'A detailed comparison of the best web archiving services for academic research, including features, limitations, and specialized use cases for each service.',
      category: 'Tools',
      readingTime: 9,
    },
    {
      id: 'academic-citation-archived',
      title: 'How to Properly Cite Archived Web Content in Academic Papers',
      excerpt: 'A comprehensive guide to citing archived web content in various academic citation styles, including APA, MLA, Chicago, and Harvard formats.',
      category: 'Academic',
      readingTime: 8,
    },
    {
      id: 'future-of-news-access',
      title: 'The Future of News Access: Trends and Predictions',
      excerpt: 'An analysis of emerging trends in digital news access, including evolving paywall models, blockchain-based micropayments, and the role of aggregators and archives.',
      category: 'Future Trends',
      readingTime: 13,
    },
  ];

  // Digital preservation statistics
  const preservationStats = [
    {
      stat: "50%",
      description: "of web citations in academic papers become inaccessible within 10 years"
    },
    {
      stat: "90 days",
      description: "average lifespan of a web page before it's changed or removed"
    },
    {
      stat: "11%",
      description: "annual rate of link rot for web content"
    },
    {
      stat: "700+ billion",
      description: "web pages preserved by the Internet Archive since 1996"
    }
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
              <span>February 10, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>11 min read</span>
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

        {/* Key Stats Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {preservationStats.map((item, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{item.stat}</div>
                <div className="text-sm text-gray-600">{item.description}</div>
              </Card>
            ))}
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="prose prose-lg max-w-none">
            <p className="lead">
              In our digital age, content disappears at an alarming rate. Web pages are modified, deleted, or moved without notice, creating significant challenges for research, accountability, and historical record-keeping. This article explores why digital preservation through web archiving is not just useful but essential for maintaining our collective knowledge and history.
            </p>

            <h2>The Ephemeral Nature of Digital Content</h2>
            <p>
              Unlike physical media, which can persist for centuries, digital content is remarkably fragile:
            </p>
            
            <ul>
              <li>Websites are regularly updated, removing previous versions</li>
              <li>Domains expire, taking all their content with them</li>
              <li>Companies go out of business, and their digital assets vanish</li>
              <li>Content is deliberately removed to avoid accountability</li>
              <li>Technical changes render old formats inaccessible</li>
            </ul>
            
            <p>
              This impermanence creates a paradox: we're producing more information than ever before, yet much of it disappears almost as quickly as it's created. The result is a potentially massive gap in our historical record.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6">
              <div className="flex">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2 flex-shrink-0" />
                <p className="text-yellow-800 text-sm">
                  <strong>The Link Rot Crisis:</strong> Studies show that approximately 50% of URLs cited in academic papers become inaccessible within 10 years, undermining the foundation of scholarly work. In legal documents, the problem is even worse, with some studies finding that up to 70% of links in court decisions eventually break.
                </p>
              </div>
            </div>

            <h2>Why Digital Preservation Matters</h2>
            
            <h3>Maintaining the Historical Record</h3>
            <p>
              Throughout history, libraries and archives have preserved knowledge for future generations. Digital preservation continues this essential function:
            </p>
            <ul>
              <li>Preserving primary source materials from our era</li>
              <li>Documenting social movements that primarily exist online</li>
              <li>Capturing evolving cultural phenomena</li>
              <li>Maintaining records of digital-native art and expression</li>
              <li>Preserving the evolution of the web itself as a historical artifact</li>
            </ul>
            
            <p>
              Without deliberate preservation efforts, future historians will face a "digital dark age" where much of early 21st century history is simply unavailable.
            </p>

            <h3>Ensuring Research Integrity</h3>
            <p>
              Academic research increasingly relies on digital sources, making preservation crucial for:
            </p>
            <ul>
              <li>Verifiability of citations and references</li>
              <li>Reproducibility of research findings</li>
              <li>Building on previous work</li>
              <li>Conducting longitudinal studies</li>
              <li>Analyzing changes in information over time</li>
            </ul>
            
            <p>
              When cited sources disappear, the foundation of scholarly work is undermined, making preservation an essential component of research integrity.
            </p>

            <h3>Supporting Accountability</h3>
            <p>
              Digital preservation plays a vital role in maintaining accountability:
            </p>
            <ul>
              <li>Preserving statements by public figures and organizations</li>
              <li>Documenting changes to policies and positions</li>
              <li>Maintaining evidence of past actions</li>
              <li>Preventing "memory-holing" of inconvenient information</li>
              <li>Supporting fact-checking and verification</li>
            </ul>
            
            <p>
              When content can be silently altered or removed, accountability suffers. Archives provide an essential check against historical revisionism.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                <p className="text-blue-800 text-sm">
                  <strong>Case Study:</strong> During the COVID-19 pandemic, web archives proved invaluable for tracking how health guidance evolved, how officials' statements changed over time, and how misinformation spread. Without these archives, much of this crucial historical information would be lost.
                </p>
              </div>
            </div>

            <h3>Preserving Cultural Heritage</h3>
            <p>
              An increasing portion of our cultural expression exists primarily or exclusively in digital form:
            </p>
            <ul>
              <li>Digital-native art and literature</li>
              <li>Social media as a record of contemporary life</li>
              <li>Online communities and their cultural contributions</li>
              <li>Digital journalism and commentary</li>
              <li>User-generated content that reflects everyday experiences</li>
            </ul>
            
            <p>
              Without preservation, future generations will lose access to these important cultural artifacts, creating a gap in our collective heritage.
            </p>

            <h2>The Challenges of Digital Preservation</h2>
            
            <h3>Technical Challenges</h3>
            <p>
              Preserving digital content presents unique technical difficulties:
            </p>
            <ul>
              <li><strong>Dynamic Content:</strong> Modern websites use JavaScript and other technologies that make complete capture difficult</li>
              <li><strong>Format Obsolescence:</strong> File formats and software become obsolete over time</li>
              <li><strong>Scale:</strong> The sheer volume of digital content makes comprehensive preservation challenging</li>
              <li><strong>Database-Driven Content:</strong> Many sites generate content dynamically from databases</li>
              <li><strong>Personalization:</strong> Content may vary based on user profiles or location</li>
            </ul>

            <h3>Legal and Ethical Challenges</h3>
            <p>
              Preservation efforts must navigate complex legal and ethical considerations:
            </p>
            <ul>
              <li><strong>Copyright:</strong> Most digital content is copyrighted, raising questions about preservation rights</li>
              <li><strong>Privacy:</strong> Some content may contain personal information that raises privacy concerns</li>
              <li><strong>"Right to be Forgotten":</strong> Tension between preservation and individuals' rights to remove content</li>
              <li><strong>Terms of Service:</strong> Many sites prohibit automated collection in their terms</li>
              <li><strong>Robots.txt:</strong> Some sites use technical measures to block archiving</li>
            </ul>

            <h3>Resource Challenges</h3>
            <p>
              Effective preservation requires significant resources:
            </p>
            <ul>
              <li><strong>Storage:</strong> Preserving the web at scale requires massive storage capacity</li>
              <li><strong>Processing Power:</strong> Capturing and indexing content demands substantial computing resources</li>
              <li><strong>Expertise:</strong> Digital preservation requires specialized knowledge</li>
              <li><strong>Funding:</strong> Long-term preservation needs sustainable financial support</li>
              <li><strong>Institutional Commitment:</strong> Preservation must continue even as technologies and priorities change</li>
            </ul>

            <h2>Current Approaches to Digital Preservation</h2>
            
            <h3>Large-Scale Web Archives</h3>
            <p>
              Several major initiatives aim to preserve broad swaths of web content:
            </p>
            <ul>
              <li><strong>Internet Archive:</strong> The largest web archive, with over 700 billion web pages preserved since 1996</li>
              <li><strong>National Library Web Archives:</strong> Many countries have national library initiatives to preserve their web domains</li>
              <li><strong>Archive.is:</strong> A service focused on on-demand preservation of specific pages</li>
              <li><strong>Common Crawl:</strong> An open repository of web crawl data available for research</li>
            </ul>

            <h3>Specialized Preservation Efforts</h3>
            <p>
              Targeted initiatives focus on preserving specific types of content:
            </p>
            <ul>
              <li><strong>Perma.cc:</strong> Focused on preserving legal citations</li>
              <li><strong>Archive-It:</strong> Allows institutions to create curated, topic-specific collections</li>
              <li><strong>WebCite:</strong> Designed specifically for academic citations</li>
              <li><strong>News Archives:</strong> Efforts to preserve news content specifically</li>
              <li><strong>Social Media Archives:</strong> Projects to preserve Twitter, Facebook, and other social platforms</li>
            </ul>

            <h3>Distributed Approaches</h3>
            <p>
              Some newer initiatives take decentralized approaches to preservation:
            </p>
            <ul>
              <li><strong>LOCKSS (Lots of Copies Keep Stuff Safe):</strong> Distributed preservation across multiple institutions</li>
              <li><strong>InterPlanetary File System (IPFS):</strong> Distributed content-addressed storage system</li>
              <li><strong>Blockchain-Based Archives:</strong> Using blockchain to create immutable records</li>
              <li><strong>Community Archiving:</strong> Collaborative preservation by user communities</li>
            </ul>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Best Practice:</strong> For important digital content, follow the 3-2-1 rule of preservation: maintain at least 3 copies, on at least 2 different types of storage media, with at least 1 copy stored in a different geographic location or in a trusted web archive.
                </p>
              </div>
            </div>

            <h2>The Role of Individual Action</h2>
            <p>
              While institutional efforts are crucial, individuals also play important roles in digital preservation:
            </p>
            
            <h3>Personal Archiving</h3>
            <p>
              Steps individuals can take to preserve content they care about:
            </p>
            <ul>
              <li>Save important web pages to personal archives</li>
              <li>Use browser extensions that facilitate easy archiving</li>
              <li>Maintain local copies of critical digital information</li>
              <li>Convert volatile formats to more stable ones</li>
              <li>Regularly back up personal digital content</li>
            </ul>
            
            <h3>Supporting Preservation Initiatives</h3>
            <p>
              Ways to contribute to broader preservation efforts:
            </p>
            <ul>
              <li>Donate to organizations like the Internet Archive</li>
              <li>Participate in community archiving projects</li>
              <li>Report missing content to appropriate archives</li>
              <li>Advocate for preservation-friendly policies</li>
              <li>Share knowledge about digital preservation</li>
            </ul>
            
            <h3>Responsible Citation Practices</h3>
            <p>
              How to ensure your own work doesn't contribute to link rot:
            </p>
            <ul>
              <li>Archive web sources before citing them</li>
              <li>Include archive URLs in citations</li>
              <li>Use persistent identifiers when available (DOIs, ARKs, etc.)</li>
              <li>Maintain a personal archive of cited sources</li>
              <li>Update citations in living documents when links break</li>
            </ul>

            <h2>The Future of Digital Preservation</h2>
            <p>
              Several emerging trends will shape how we preserve digital content in the coming years:
            </p>
            
            <h3>AI-Enhanced Preservation</h3>
            <p>
              Artificial intelligence is improving preservation capabilities:
            </p>
            <ul>
              <li>Machine learning to identify at-risk content</li>
              <li>Automated quality assessment of archived materials</li>
              <li>AI-powered capture of dynamic content</li>
              <li>Natural language processing to enhance metadata</li>
              <li>Predictive models for preservation prioritization</li>
            </ul>
            
            <h3>Blockchain and Decentralized Storage</h3>
            <p>
              New technologies offer novel approaches to preservation:
            </p>
            <ul>
              <li>Content-addressed storage systems</li>
              <li>Immutable records of digital provenance</li>
              <li>Distributed storage across global networks</li>
              <li>Cryptographic verification of content authenticity</li>
              <li>Tokenized incentives for preservation participation</li>
            </ul>
            
            <h3>Legal and Policy Developments</h3>
            <p>
              The legal landscape for digital preservation is evolving:
            </p>
            <ul>
              <li>Expanded legal deposit laws for digital content</li>
              <li>Copyright exceptions specifically for preservation</li>
              <li>International cooperation on preservation standards</li>
              <li>Balancing preservation with privacy regulations</li>
              <li>Institutional mandates for digital preservation</li>
            </ul>

            <h2>Conclusion: Preservation as a Shared Responsibility</h2>
            <p>
              Digital preservation is not merely a technical challenge but a cultural imperative. As we transition to an increasingly digital society, ensuring the longevity of our collective knowledge, cultural expressions, and historical record requires deliberate effort and shared responsibility.
            </p>
            
            <p>
              Institutions like libraries, archives, and universities play crucial roles, but so do technology companies, governments, and individuals. By understanding the importance of digital preservation and taking concrete steps to support it, we can help ensure that future generations will have access to the rich digital record we're creating today.
            </p>
            
            <p>
              In a world where digital content can disappear with a server migration or a company closure, active preservation is not optional—it's essential for maintaining the continuity of human knowledge and culture in the digital age.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-bold text-xl">RK</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Digital Preservation Specialist</p>
                <p className="text-gray-500 text-sm">
                  Dr. Robert Kim is a digital preservation specialist with over 15 years of experience in library science and digital archiving. He has led preservation initiatives at major research libraries and currently serves as a consultant to cultural heritage institutions on digital preservation strategies.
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
            <Link href="/content-hub/supporting-journalism">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub/future-of-news-access">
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

        {/* Digital Preservation Tools */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Essential Digital Preservation Tools</h2>
          
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Archive className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Internet Archive Wayback Machine</h3>
                  <p className="text-gray-600 text-sm mb-2">The largest and most comprehensive web archive, with over 700 billion web pages saved since 1996.</p>
                  <a 
                    href="https://web.archive.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    web.archive.org
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Link2 className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Perma.cc</h3>
                  <p className="text-gray-600 text-sm mb-2">A service designed specifically for creating permanent links for citations in scholarly works and legal documents.</p>
                  <a 
                    href="https://perma.cc/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    perma.cc
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <History className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Archive.is (Archive.today)</h3>
                  <p className="text-gray-600 text-sm mb-2">An on-demand archiving service that creates high-fidelity snapshots of web pages, often capturing content that other archives miss.</p>
                  <a 
                    href="https://archive.is/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    archive.is
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Article Unlocker</h3>
                  <p className="text-gray-600 text-sm mb-2">A specialized service that combines multiple archiving methods with intelligent routing for optimal results, particularly for article content.</p>
                  <a 
                    href="/" 
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    article-archive.app
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Contribute to Digital Preservation
            </h3>
            <p className="text-gray-600 mb-6">
              Help preserve important digital content for future generations by using Article Unlocker to create archives of valuable web content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Archive className="h-4 w-4 mr-2" />
                  Start Archiving Content
                </Button>
              </Link>
              <a href="https://archive.org/donate/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Support the Internet Archive
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
}