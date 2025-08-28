import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, AlertTriangle, Heart, CreditCard, Gift, Coffee } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';

export const metadata: Metadata = {
  title: 'How to Support Journalism While Accessing Information | Article Unlocker',
  description: 'Practical strategies for supporting quality journalism financially while still accessing the information you need for research, education, and informed citizenship.',
  keywords: 'support journalism, media funding, news subscriptions, micropayments, journalism patronage, sustainable news, quality journalism',
  openGraph: {
    title: 'How to Support Journalism While Accessing Information',
    description: 'Practical ways to support quality journalism while maintaining access to information.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/supporting-journalism',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/supporting-journalism',
  },
};

export default function SupportingJournalismPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Supporting Journalism', url: '/content-hub/supporting-journalism' },
    ],
  };

  const articleData = {
    title: 'How to Support Journalism While Accessing Information',
    description: 'Practical strategies for supporting quality journalism financially while still accessing the information you need for research, education, and informed citizenship.',
    author: 'Lisa Washington',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/lisa-washington',
    publishDate: '2025-02-05T10:00:00Z',
    modifiedDate: '2025-02-08T14:30:00Z',
    image: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg',
    imageCaption: 'Person reading news on tablet',
    section: 'Media Literacy',
    tags: ['journalism support', 'media funding', 'subscriptions', 'micropayments'],
    wordCount: 1800,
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
      id: 'journalists-archive-services',
      title: 'How Journalists Use Archive Services for Fact-Checking',
      excerpt: 'Learn how professional journalists use web archives like the Wayback Machine and archive.is to verify sources, track changes to online content, and maintain accountability in reporting.',
      category: 'Journalism',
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

  // Support options data
  const supportOptions = [
    {
      title: "Strategic Subscriptions",
      icon: CreditCard,
      description: "Subscribe to publications you read most frequently",
      tips: [
        "Choose 1-2 core publications you read regularly",
        "Look for student, educator, or researcher discounts",
        "Consider annual subscriptions for better value",
        "Share family subscriptions when available",
        "Take advantage of promotional offers"
      ],
      examples: [
        "New York Times Digital ($17/month or $4/week for students)",
        "Washington Post Digital ($10/month with educator discount)",
        "The Atlantic ($59.99/year, includes print and digital)"
      ]
    },
    {
      title: "Micropayments & Article Passes",
      icon: Coffee,
      description: "Pay for individual articles or small bundles",
      tips: [
        "Use services that allow per-article purchases",
        "Look for publications offering article passes",
        "Consider day passes for intensive research days",
        "Track spending to ensure cost-effectiveness"
      ],
      examples: [
        "Blendle - pay per article across multiple publications",
        "Winnipeg Free Press - 27¢ per article model",
        "The Guardian - contribute any amount per article"
      ]
    },
    {
      title: "Donations & Memberships",
      icon: Heart,
      description: "Support non-profit and reader-funded journalism",
      tips: [
        "Set up small monthly donations to key publications",
        "Join membership programs that offer benefits",
        "Support local news organizations in your community",
        "Contribute to journalism crowdfunding campaigns"
      ],
      examples: [
        "The Guardian - reader-funded model with no paywall",
        "ProPublica - non-profit investigative journalism",
        "Your local public radio station's news department",
        "Kickstarter campaigns for independent journalism projects"
      ]
    },
    {
      title: "Bundled Services",
      icon: Gift,
      description: "Access multiple publications through aggregators",
      tips: [
        "Subscribe to services that bundle multiple publications",
        "Check if your library offers digital access to news",
        "Look for academic access through your institution",
        "Consider premium news aggregator subscriptions"
      ],
      examples: [
        "Apple News+ ($9.99/month for 300+ publications)",
        "PressReader (available through many libraries)",
        "Inkl - curated quality news subscription",
        "Institutional access through academic libraries"
      ]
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
          <Badge className="mb-4 bg-green-600">{articleData.section}</Badge>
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
              <span>February 5, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>7 min read</span>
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
              Quality journalism is essential for democracy, but the digital transformation has disrupted traditional funding models. This guide offers practical strategies for supporting journalism financially while still accessing the information you need for research, education, and informed citizenship.
            </p>

            <h2>The Journalism Funding Crisis</h2>
            <p>
              Before exploring solutions, it's important to understand the challenge. The digital revolution has fundamentally disrupted journalism's business model:
            </p>
            
            <ul>
              <li>Print advertising revenue has declined by over 70% since 2000</li>
              <li>Digital advertising revenue primarily benefits tech platforms, not publishers</li>
              <li>Free online content created expectations that quality journalism should be free</li>
              <li>Over 2,000 local newspapers have closed in the past 15 years</li>
              <li>Newsroom employment has dropped by 26% since 2008</li>
            </ul>
            
            <p>
              This crisis threatens the sustainability of quality journalism at precisely the time when reliable information is most needed. However, there are multiple ways to support journalism while still meeting your information needs.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <Heart className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Why Support Matters:</strong> Quality journalism requires professional reporters, editors, fact-checkers, and legal review. These resources can only be maintained with sustainable funding from readers who value accurate, in-depth reporting.
                </p>
              </div>
            </div>

            <h2>Balanced Approaches to Supporting Journalism</h2>
            
            {supportOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div key={index} className="mb-8">
                  <h3 className="flex items-center">
                    <Icon className="h-6 w-6 mr-2 text-blue-600" />
                    {option.title}
                  </h3>
                  
                  <p className="mb-4">{option.description}</p>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">Tips:</h4>
                  <ul className="mb-4">
                    {option.tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                  <ul className="mb-4">
                    {option.examples.map((example, i) => (
                      <li key={i}>{example}</li>
                    ))}
                  </ul>
                </div>
              );
            })}

            <h2>Institutional Access Options</h2>
            <p>
              Many institutions provide access to news publications:
            </p>
            
            <h3>Libraries</h3>
            <p>
              Public and university libraries often provide free access to:
            </p>
            <ul>
              <li>Digital newspaper subscriptions</li>
              <li>Database services like ProQuest and Factiva</li>
              <li>Archive access to historical newspapers</li>
              <li>PressReader and similar services with current publications</li>
            </ul>
            
            <p>
              Most libraries offer remote access with a library card, allowing you to access these resources from home.
            </p>

            <h3>Educational Institutions</h3>
            <p>
              If you're affiliated with a university or school:
            </p>
            <ul>
              <li>Check your institution's library for news subscriptions</li>
              <li>Look for student/faculty discount programs</li>
              <li>Use campus IP access for publications</li>
              <li>Ask librarians about news database access</li>
            </ul>

            <h3>Employer Benefits</h3>
            <p>
              Some employers provide:
            </p>
            <ul>
              <li>Corporate subscriptions to major publications</li>
              <li>Professional development allowances that can cover subscriptions</li>
              <li>Access to industry-specific news services</li>
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6">
              <div className="flex">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2 flex-shrink-0" />
                <p className="text-yellow-800 text-sm">
                  <strong>Important Note:</strong> When using institutional access, respect the terms of service. These resources are provided for personal research and educational use, not for redistribution or commercial purposes.
                </p>
              </div>
            </div>

            <h2>Ethical Use of Archive Services</h2>
            <p>
              Web archiving services like Article Unlocker can be used ethically alongside support for journalism:
            </p>
            
            <h3>Appropriate Use Cases</h3>
            <ul>
              <li><strong>Research:</strong> Accessing specific sources for academic or professional research</li>
              <li><strong>Education:</strong> Finding materials for educational purposes</li>
              <li><strong>Fact-checking:</strong> Verifying information across multiple sources</li>
              <li><strong>Occasional access:</strong> Reading articles from publications you don't regularly use</li>
            </ul>
            
            <h3>Balancing Access with Support</h3>
            <p>
              Consider these balanced approaches:
            </p>
            <ul>
              <li>Subscribe to publications you read frequently (more than 5 articles per month)</li>
              <li>Use archive services primarily for occasional access to other publications</li>
              <li>Make donations to publications you access through archives when possible</li>
              <li>Share and promote quality journalism to help publications build audience</li>
            </ul>

            <h2>Non-Financial Ways to Support Journalism</h2>
            <p>
              Beyond financial support, you can help quality journalism through:
            </p>
            
            <h3>Engagement</h3>
            <ul>
              <li>Share quality articles on social media</li>
              <li>Discuss and recommend good journalism to friends and colleagues</li>
              <li>Engage thoughtfully in comment sections</li>
              <li>Subscribe to newsletters even if they're free</li>
            </ul>
            
            <h3>Feedback</h3>
            <ul>
              <li>Provide constructive feedback to journalists and editors</li>
              <li>Report errors when you find them</li>
              <li>Participate in reader surveys</li>
              <li>Suggest stories and sources</li>
            </ul>
            
            <h3>Advocacy</h3>
            <ul>
              <li>Support policies that help sustain local journalism</li>
              <li>Advocate for media literacy education</li>
              <li>Promote transparency in news funding</li>
              <li>Support public media funding</li>
            </ul>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                <p className="text-blue-800 text-sm">
                  <strong>Pro Tip:</strong> Create a personal "journalism support budget" - decide how much you can afford monthly for news, then allocate it strategically across subscriptions, donations, and micropayments to maximize both your access and your support for quality journalism.
                </p>
              </div>
            </div>

            <h2>Emerging Models Worth Supporting</h2>
            <p>
              Several innovative approaches to journalism funding are worth considering:
            </p>
            
            <h3>Non-Profit Journalism</h3>
            <p>
              Organizations like ProPublica, The Marshall Project, and The Center for Investigative Reporting produce high-quality journalism funded by donations and grants rather than advertising or subscriptions.
            </p>
            
            <h3>Cooperative Ownership</h3>
            <p>
              Publications like The Correspondent and Defector are owned by their journalists or readers, creating direct accountability to their audience rather than to advertisers or corporate owners.
            </p>
            
            <h3>Local News Initiatives</h3>
            <p>
              Projects like the American Journalism Project and Report for America are working to rebuild local news ecosystems through innovative funding and staffing models.
            </p>

            <h2>Conclusion: A Sustainable Information Ecosystem</h2>
            <p>
              The goal isn't to pay for every piece of content you consume, but rather to contribute meaningfully to sustaining the journalism ecosystem while meeting your information needs. By thoughtfully allocating your resources—both financial and attention—you can help ensure the future of quality journalism while still accessing the information you need for research, education, and informed citizenship.
            </p>
            
            <p>
              Remember that journalism is a public good that benefits society beyond just the individual reader. Your support helps maintain the information infrastructure that democracy depends on, even when you personally access some content through alternative means.
            </p>
            
            <p>
              By finding your own balanced approach to supporting journalism while meeting your information needs, you contribute to a more sustainable and healthy information ecosystem for everyone.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-green-600 font-bold text-xl">LW</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Media Sustainability Expert</p>
                <p className="text-gray-500 text-sm">
                  Lisa Washington is a media sustainability expert who has worked with news organizations around the world to develop viable business models for digital journalism. She previously served as Director of Reader Revenue at a major metropolitan newspaper and now consults on sustainable journalism projects.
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
            <Link href="/content-hub/top-archive-services">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub/digital-preservation-importance">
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

        {/* Support Options Comparison */}
        <div className="max-w-4xl mx-auto mb-16 overflow-x-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Journalism Support Options Comparison</h2>
          <div className="border rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Support Method</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Best For</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost Range</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Impact Level</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Full Subscription</td>
                  <td className="px-6 py-4 text-sm text-gray-500">Regular readers of specific publications</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$10-50/month</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                    </div>
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Micropayments</td>
                  <td className="px-6 py-4 text-sm text-gray-500">Occasional readers of multiple sources</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$0.25-2 per article</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 outline" />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Donations</td>
                  <td className="px-6 py-4 text-sm text-gray-500">Supporting non-profit journalism</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$5-100/month</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                    </div>
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Bundled Services</td>
                  <td className="px-6 py-4 text-sm text-gray-500">Readers who want variety</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$10-20/month</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 outline" />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Library Access</td>
                  <td className="px-6 py-4 text-sm text-gray-500">Students, researchers, budget-conscious</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Free with library card</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                      <Heart className="h-4 w-4 text-red-500 outline" />
                      <Heart className="h-4 w-4 text-red-500 outline" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50 border-green-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Balance Access with Support
            </h3>
            <p className="text-gray-600 mb-6">
              Article Unlocker encourages supporting quality journalism while providing access for educational and research purposes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-green-600 hover:bg-green-700">
                  <FileText className="h-4 w-4 mr-2" />
                  Try Article Unlocker
                </Button>
              </Link>
              <a href="https://www.propublica.org/donate" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                  <Heart className="h-4 w-4 mr-2" />
                  Support Non-Profit Journalism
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