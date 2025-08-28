import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, ExternalLink, FileText, Search, Share2, Star, Users } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'Content Hub | Article Unlocker - Research & Educational Resources',
  description: 'Explore our collection of guides, tutorials and educational resources about web archiving, research methods, and information access.',
  keywords: 'web archiving guide, research methods, paywall ethics, academic resources, journalism tools, digital preservation',
  openGraph: {
    title: 'Content Hub - Article Unlocker Research & Educational Resources',
    description: 'Comprehensive guides and resources for researchers, students, and journalists.',
    type: 'website',
    url: 'https://article-archive.app/content-hub',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub',
  },
};

// Content hub articles
const contentArticles = [
  {
    id: 'accessing-paywalled-research',
    title: 'Complete Guide to Accessing Paywalled Research Papers',
    excerpt: 'A comprehensive guide to legally accessing research papers behind paywalls using institutional access, open repositories, preprint servers, and web archiving tools.',
    category: 'Research',
    readingTime: 12,
    date: '2025-01-15',
    author: 'Dr. Sarah Johnson',
    authorTitle: 'Digital Research Specialist',
    featured: true,
    image: 'https://images.pexels.com/photos/159751/book-read-literature-pages-159751.jpeg',
    tags: ['academic research', 'open access', 'sci-hub', 'institutional access']
  },
  {
    id: 'journalists-archive-services',
    title: 'How Journalists Use Archive Services for Fact-Checking',
    excerpt: 'Learn how professional journalists use web archives like the Wayback Machine and archive.is to verify sources, track changes to online content, and maintain accountability in reporting.',
    category: 'Journalism',
    readingTime: 8,
    date: '2025-01-20',
    author: 'Michael Rivera',
    authorTitle: 'Investigative Journalist',
    featured: true,
    image: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg',
    tags: ['journalism', 'fact-checking', 'wayback machine', 'digital verification']
  },
  {
    id: 'ethics-of-paywalls',
    title: 'The Ethics of Paywalls: A Balanced Perspective',
    excerpt: 'An exploration of the ethical considerations surrounding paywalls, including the need to support quality journalism while ensuring information access for educational and research purposes.',
    category: 'Ethics',
    readingTime: 10,
    date: '2025-01-25',
    author: 'Prof. Emma Chen',
    authorTitle: 'Media Ethics Researcher',
    featured: true,
    image: 'https://images.pexels.com/photos/6335/man-coffee-cup-pen.jpg',
    tags: ['media ethics', 'journalism funding', 'information access', 'digital divide']
  },
  {
    id: 'top-archive-services',
    title: 'Top 10 Archive Services for Researchers',
    excerpt: 'A detailed comparison of the best web archiving services for academic research, including features, limitations, and specialized use cases for each service.',
    category: 'Tools',
    readingTime: 9,
    date: '2025-02-01',
    author: 'Alex Thompson',
    authorTitle: 'Digital Archivist',
    featured: false,
    image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg',
    tags: ['web archives', 'digital preservation', 'research tools', 'wayback machine']
  },
  {
    id: 'supporting-journalism',
    title: 'How to Support Journalism While Accessing Information',
    excerpt: 'Practical strategies for supporting quality journalism financially while still accessing the information you need for research, education, and informed citizenship.',
    category: 'Media Literacy',
    readingTime: 7,
    date: '2025-02-05',
    author: 'Lisa Washington',
    authorTitle: 'Media Sustainability Expert',
    featured: false,
    image: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg',
    tags: ['journalism support', 'media funding', 'subscriptions', 'micropayments']
  },
  {
    id: 'digital-preservation-importance',
    title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
    excerpt: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
    category: 'Digital Preservation',
    readingTime: 11,
    date: '2025-02-10',
    author: 'Dr. Robert Kim',
    authorTitle: 'Digital Preservation Specialist',
    featured: false,
    image: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg',
    tags: ['digital preservation', 'link rot', 'web archiving', 'digital history']
  },
  {
    id: 'academic-citation-archived',
    title: 'How to Properly Cite Archived Web Content in Academic Papers',
    excerpt: 'A comprehensive guide to citing archived web content in various academic citation styles, including APA, MLA, Chicago, and Harvard formats.',
    category: 'Academic',
    readingTime: 8,
    date: '2025-02-15',
    author: 'Dr. Jennifer Martinez',
    authorTitle: 'Professor of Information Science',
    featured: false,
    image: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg',
    tags: ['academic citation', 'research methods', 'web archives', 'scholarly writing']
  },
  {
    id: 'future-of-news-access',
    title: 'The Future of News Access: Trends and Predictions',
    excerpt: 'An analysis of emerging trends in digital news access, including evolving paywall models, blockchain-based micropayments, and the role of aggregators and archives.',
    category: 'Future Trends',
    readingTime: 13,
    date: '2025-02-20',
    author: 'Thomas Wright',
    authorTitle: 'Digital Media Futurist',
    featured: false,
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
    tags: ['future of news', 'media trends', 'micropayments', 'blockchain publishing']
  }
];

export default function ContentHubPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
    ],
  };

  const websiteData = {
    name: 'Article Unlocker Content Hub',
    description: 'Educational resources and guides for researchers, journalists, and students',
  };

  return (
    <main className="min-h-screen bg-white">
      <StructuredData type="breadcrumb" data={breadcrumbData} />
      <StructuredData type="website" data={websiteData} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Content Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Explore our collection of guides, tutorials, and educational resources about web archiving, research methods, and information access.
          </p>
        </div>

        {/* Featured Articles */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {contentArticles.filter(article => article.featured).map((article) => (
              <Card key={article.id} className="overflow-hidden flex flex-col h-full">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <Badge className="absolute top-3 right-3 bg-blue-600">{article.category}</Badge>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{article.readingTime} min read</span>
                    <span className="mx-2">•</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="mt-auto">
                    <Link href={`/content-hub/${article.id}`}>
                      <Button className="w-full">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Read Article
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* All Articles */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">All Resources</h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Filter by:</span>
              <select className="text-sm border rounded-md px-2 py-1">
                <option>All Categories</option>
                <option>Research</option>
                <option>Journalism</option>
                <option>Ethics</option>
                <option>Tools</option>
                <option>Academic</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-6">
            {contentArticles.map((article) => (
              <Card key={article.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4 lg:w-1/5">
                    <div className="relative h-40 md:h-full rounded-lg overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-3/4 lg:w-4/5">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="bg-blue-600">{article.category}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{article.readingTime} min read</span>
                      </div>
                      <div className="text-sm text-gray-500">{article.date}</div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                    <p className="text-gray-600 mb-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                          <span className="text-blue-600 font-bold">{article.author.charAt(0)}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{article.author}</div>
                          <div className="text-xs text-gray-500">{article.authorTitle}</div>
                        </div>
                      </div>
                      <Link href={`/content-hub/${article.id}`}>
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-4 w-4 mr-1" />
                          Read More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Topics Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Topics</h2>
          <div className="flex flex-wrap gap-3">
            {['Web Archiving', 'Research Methods', 'Journalism', 'Academic Writing', 
              'Digital Preservation', 'Media Ethics', 'Information Access', 'Citation Guides',
              'Fact-Checking', 'Digital Literacy', 'Open Access', 'Paywall Ethics'].map((topic) => (
              <Link href={`/content-hub/topics/${topic.toLowerCase().replace(/\s+/g, '-')}`} key={topic}>
                <Badge variant="outline" className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
                  {topic}
                </Badge>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="mb-16">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-2/3">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Subscribe to Our Newsletter</h2>
                <p className="text-gray-600 mb-4">
                  Get the latest articles, guides, and resources delivered directly to your inbox. 
                  We'll send you valuable content about research methods, web archiving, and information access.
                </p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Subscribe
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="h-12 w-12 text-blue-600" />
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Resources Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Additional Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Search className="h-5 w-5 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900">Research Guides</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Comprehensive guides for academic research, including citation methods, source verification, and digital archives.
              </p>
              <Link href="/content-hub/categories/research-guides">
                <Button variant="outline" size="sm" className="w-full">
                  View Guides
                </Button>
              </Link>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900">For Journalists</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Resources for journalists including fact-checking tools, source verification methods, and digital preservation techniques.
              </p>
              <Link href="/content-hub/categories/journalism">
                <Button variant="outline" size="sm" className="w-full">
                  View Resources
                </Button>
              </Link>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                  <Star className="h-5 w-5 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900">Best Practices</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Recommended approaches for ethical information access, supporting quality journalism, and responsible research.
              </p>
              <Link href="/content-hub/categories/best-practices">
                <Button variant="outline" size="sm" className="w-full">
                  View Best Practices
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Have a Topic Suggestion?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We're constantly expanding our content library. If you have suggestions for topics you'd like us to cover, 
            or if you're interested in contributing as a guest author, we'd love to hear from you.
          </p>
          <Button asChild>
            <a href="mailto:content@article-archive.app">
              Contact Our Content Team
            </a>
          </Button>
        </section>
      </div>

      <Footer />
    </main>
  );
}