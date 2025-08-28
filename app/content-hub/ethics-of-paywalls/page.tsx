import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, AlertTriangle, Scale } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'The Ethics of Paywalls: A Balanced Perspective | Article Unlocker',
  description: 'An exploration of the ethical considerations surrounding paywalls, including the need to support quality journalism while ensuring information access for educational and research purposes.',
  keywords: 'paywall ethics, journalism funding, information access, digital divide, media business models, news paywalls ethics',
  openGraph: {
    title: 'The Ethics of Paywalls: A Balanced Perspective',
    description: 'Exploring the ethical balance between supporting journalism and ensuring information access.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/ethics-of-paywalls',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/ethics-of-paywalls',
  },
};

export default function EthicsOfPaywallsPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Ethics of Paywalls', url: '/content-hub/ethics-of-paywalls' },
    ],
  };

  const articleData = {
    title: 'The Ethics of Paywalls: A Balanced Perspective',
    description: 'An exploration of the ethical considerations surrounding paywalls, including the need to support quality journalism while ensuring information access for educational and research purposes.',
    author: 'Prof. Emma Chen',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/emma-chen',
    publishDate: '2025-01-25T11:00:00Z',
    modifiedDate: '2025-01-28T16:30:00Z',
    image: 'https://images.pexels.com/photos/6335/man-coffee-cup-pen.jpg',
    imageCaption: 'Person reading newspaper with coffee',
    section: 'Ethics',
    tags: ['media ethics', 'journalism funding', 'information access', 'digital divide'],
    wordCount: 2300,
  };

  const relatedArticles = [
    {
      id: 'accessing-paywalled-research',
      title: 'Complete Guide to Accessing Paywalled Research Papers',
      excerpt: 'A comprehensive guide to legally accessing research papers behind paywalls using institutional access, open repositories, preprint servers, and web archiving tools.',
      category: 'Research',
      readingTime: 12,
    },
    {
      id: 'supporting-journalism',
      title: 'How to Support Journalism While Accessing Information',
      excerpt: 'Practical strategies for supporting quality journalism financially while still accessing the information you need for research, education, and informed citizenship.',
      category: 'Media Literacy',
      readingTime: 7,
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
          <Badge className="mb-4 bg-purple-600">{articleData.section}</Badge>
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
              <span>January 25, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>10 min read</span>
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
              The rise of digital paywalls has sparked intense debate about the balance between sustainable journalism and equitable information access. This article explores the ethical dimensions of paywalls from multiple perspectives, considering both the necessity of funding quality journalism and the importance of information accessibility.
            </p>

            <h2>The Evolution of News Funding Models</h2>
            <p>
              To understand the ethics of paywalls, we must first understand how journalism funding has evolved:
            </p>
            
            <ul>
              <li><strong>Traditional Model:</strong> Print newspapers funded by subscriptions, newsstand sales, and advertising</li>
              <li><strong>Early Digital Era:</strong> Free online content funded primarily by digital advertising</li>
              <li><strong>Current Landscape:</strong> Hybrid models including paywalls, subscriptions, and advertising</li>
            </ul>
            
            <p>
              The transition to digital disrupted traditional revenue streams, with many publications initially offering content for free online. This "original sin" of journalism created expectations of free access that proved unsustainable as digital advertising revenue failed to replace print losses.
            </p>

            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 my-6">
              <div className="flex">
                <Scale className="h-6 w-6 text-purple-600 mr-2 flex-shrink-0" />
                <p className="text-purple-800 text-sm">
                  <strong>Ethical Tension:</strong> The fundamental tension lies between the need to fund quality journalism and the democratic ideal of an informed citizenry with equal access to information.
                </p>
              </div>
            </div>

            <h2>The Case for Paywalls</h2>
            
            <h3>Economic Sustainability</h3>
            <p>
              Quality journalism requires significant resources:
            </p>
            <ul>
              <li>Professional journalists with specialized expertise</li>
              <li>Editors, fact-checkers, and legal review</li>
              <li>Investigative reporting that may take months</li>
              <li>Technical infrastructure for digital publishing</li>
              <li>Protection from legal challenges</li>
            </ul>
            
            <p>
              Without sustainable revenue, these resources cannot be maintained, leading to staff cuts, reduced coverage, and ultimately, lower quality journalism.
            </p>

            <h3>Independence from Influence</h3>
            <p>
              Reader-funded models provide greater editorial independence:
            </p>
            <ul>
              <li>Less reliance on advertising revenue reduces pressure from commercial interests</li>
              <li>Subscription models align incentives with reader interests rather than advertiser preferences</li>
              <li>Financial stability enables publications to resist pressure from powerful subjects of reporting</li>
            </ul>
            
            <p>
              Publications primarily funded by readers can more easily maintain editorial independence and focus on substantive reporting rather than clickbait.
            </p>

            <h3>Value Signaling</h3>
            <p>
              Paywalls signal that journalism has value and is worth paying for. Free content is often perceived as having less value, while paid content carries expectations of quality and reliability.
            </p>

            <h2>The Case Against Paywalls</h2>
            
            <h3>Information Inequality</h3>
            <p>
              Paywalls create tiered access to information:
            </p>
            <ul>
              <li>Those who can afford subscriptions gain access to quality reporting</li>
              <li>Those with financial constraints rely on free alternatives, which may be lower quality or ad-dominated</li>
              <li>This creates information asymmetry based on economic status</li>
            </ul>
            
            <p>
              In a democratic society, equal access to reliable information is crucial for civic participation. Paywalls potentially undermine this principle by restricting access based on ability to pay.
            </p>

            <h3>Public Interest Journalism</h3>
            <p>
              Some information serves a vital public interest:
            </p>
            <ul>
              <li>Public health information during crises</li>
              <li>Coverage of elections and political processes</li>
              <li>Reporting on government actions and policies</li>
              <li>Investigations into corporate wrongdoing</li>
            </ul>
            
            <p>
              When such information is behind paywalls, it limits public awareness and accountability, potentially harming democratic processes and public welfare.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6">
              <div className="flex">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2 flex-shrink-0" />
                <p className="text-yellow-800 text-sm">
                  <strong>Critical Concern:</strong> During the COVID-19 pandemic, many publications temporarily removed paywalls from public health information, acknowledging that some information is too important to restrict.
                </p>
              </div>
            </div>

            <h3>Educational and Research Access</h3>
            <p>
              Paywalls can impede educational and research activities:
            </p>
            <ul>
              <li>Students may lack access to sources needed for assignments</li>
              <li>Researchers without institutional subscriptions face barriers</li>
              <li>Teachers cannot easily share current events materials</li>
              <li>Independent scholars and citizen researchers are disadvantaged</li>
            </ul>
            
            <p>
              While academic journals have long operated behind paywalls, the extension of this model to news creates additional barriers to knowledge.
            </p>

            <h2>Ethical Middle Grounds</h2>
            
            <h3>Metered Paywalls</h3>
            <p>
              Many publications have adopted metered paywalls that allow a certain number of free articles before requiring payment. This approach:
            </p>
            <ul>
              <li>Provides casual readers with limited free access</li>
              <li>Encourages heavy users to subscribe</li>
              <li>Balances revenue needs with some level of open access</li>
              <li>Allows content to remain discoverable through search engines</li>
            </ul>

            <h3>Selective Paywalls</h3>
            <p>
              Some publications place only certain content behind paywalls:
            </p>
            <ul>
              <li>Breaking news and public interest reporting remains free</li>
              <li>Analysis, opinion, and premium features require subscription</li>
              <li>This approach maintains public access to essential information</li>
            </ul>

            <h3>Alternative Funding Models</h3>
            <p>
              Beyond traditional paywalls, several alternative models are emerging:
            </p>
            <ul>
              <li><strong>Micropayments:</strong> Pay small amounts for individual articles</li>
              <li><strong>Bundled subscriptions:</strong> Access multiple publications through a single subscription</li>
              <li><strong>Membership models:</strong> Support publications through membership with additional benefits</li>
              <li><strong>Public funding:</strong> Government support for public interest journalism</li>
              <li><strong>Nonprofit journalism:</strong> Funded through grants and donations</li>
            </ul>

            <h2>Archiving Services: An Ethical Gray Area</h2>
            <p>
              Web archiving services like Article Unlocker exist in an ethical gray area:
            </p>
            
            <h3>Arguments Supporting Archiving Services</h3>
            <ul>
              <li>They primarily serve educational and research purposes</li>
              <li>They help preserve digital content that might otherwise be lost</li>
              <li>They provide access for those with legitimate needs but financial constraints</li>
              <li>They operate similarly to libraries, which have traditionally provided free access to information</li>
            </ul>
            
            <h3>Arguments Against Archiving Services</h3>
            <ul>
              <li>They potentially undermine the subscription models that fund journalism</li>
              <li>They may reduce the incentive for users to pay for content</li>
              <li>They could be used to circumvent legitimate paywalls indiscriminately</li>
            </ul>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Ethical Use:</strong> The most ethically sound approach is to use archiving services primarily for research, education, and occasional access, while supporting publications you regularly read through subscriptions when financially possible.
                </p>
              </div>
            </div>

            <h2>Balancing Competing Values</h2>
            <p>
              The ethics of paywalls ultimately involves balancing several important values:
            </p>
            
            <h3>Supporting Quality Journalism</h3>
            <p>
              Quality journalism is essential for democracy and requires sustainable funding. Paying for valuable content helps ensure its continued production.
            </p>
            
            <h3>Ensuring Information Access</h3>
            <p>
              Democratic societies require informed citizens with access to reliable information regardless of economic status.
            </p>
            
            <h3>Respecting Intellectual Property</h3>
            <p>
              Journalists and publications have legitimate rights to control and be compensated for their work.
            </p>
            
            <h3>Promoting Educational Use</h3>
            <p>
              Educational and research uses of content serve important social purposes and have traditionally received special consideration.
            </p>

            <h2>Conclusion: A Framework for Ethical Decisions</h2>
            <p>
              Rather than viewing the paywall debate as binary, we can adopt a nuanced framework:
            </p>
            <ul>
              <li><strong>Support what you value:</strong> Subscribe to publications you read regularly</li>
              <li><strong>Respect fair use:</strong> Use archives primarily for research, education, and occasional access</li>
              <li><strong>Advocate for balance:</strong> Support publications that maintain some free access to public interest content</li>
              <li><strong>Consider alternatives:</strong> Explore library access, educational subscriptions, and other legitimate means</li>
            </ul>
            
            <p>
              The ethics of paywalls and their circumvention isn't black and white. By thoughtfully considering the competing values at stake, we can make decisions that both support quality journalism and promote equitable information access.
            </p>
            
            <p>
              As media models continue to evolve, the most ethical approach is one that recognizes both the need to fund quality journalism and the importance of information access for education, research, and informed citizenship.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-purple-600 font-bold text-xl">EC</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Media Ethics Researcher</p>
                <p className="text-gray-500 text-sm">
                  Professor Emma Chen is a leading researcher in media ethics and digital information access at Stanford University. Her work focuses on the intersection of technology, journalism, and democratic values in the digital age.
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
            <Link href="/content-hub/journalists-archive-services">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub/top-archive-services">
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
            <h3 className="font-bold text-gray-900 mb-4">Further Reading</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://www.cjr.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Columbia Journalism Review - The Business of News
                </a>
              </li>
              <li>
                <a 
                  href="https://www.niemanlab.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Nieman Lab - Future of Journalism
                </a>
              </li>
              <li>
                <a 
                  href="https://reutersinstitute.politics.ox.ac.uk/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Reuters Institute for the Study of Journalism
                </a>
              </li>
              <li>
                <a 
                  href="https://www.spj.org/ethicscode.asp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Society of Professional Journalists - Code of Ethics
                </a>
              </li>
              <li>
                <a 
                  href="https://knightfoundation.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Knight Foundation - Journalism Research
                </a>
              </li>
            </ul>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Balancing Access and Support
            </h3>
            <p className="text-gray-600 mb-6">
              Article Unlocker encourages supporting quality journalism through subscriptions when possible, while providing access for educational and research purposes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <FileText className="h-4 w-4 mr-2" />
                  Try Article Unlocker
                </Button>
              </Link>
              <Link href="/content-hub/supporting-journalism">
                <Button variant="outline">
                  Learn How to Support Journalism
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
}