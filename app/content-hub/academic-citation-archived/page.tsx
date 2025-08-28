import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';
import { ArrowLeft, BookOpen, Clock, Share2, User, Calendar, ArrowRight, ExternalLink, FileText, CheckCircle, AlertTriangle, Link2, Archive } from 'lucide-react';
import { StructuredData } from '@/components/seo/structured-data';
import { ClipboardCopyButton } from '@/components/clipboard-copy-button';

export const metadata: Metadata = {
  title: 'How to Properly Cite Archived Web Content in Academic Papers | Article Unlocker',
  description: 'A comprehensive guide to citing archived web content in various academic citation styles, including APA, MLA, Chicago, and Harvard formats.',
  keywords: 'academic citation, archived web content, citation styles, APA citation, MLA citation, Chicago citation, Harvard citation, web archives',
  openGraph: {
    title: 'How to Properly Cite Archived Web Content in Academic Papers',
    description: 'Learn the correct formats for citing archived web content in academic papers across all major citation styles.',
    type: 'article',
    url: 'https://article-archive.app/content-hub/academic-citation-archived',
  },
  alternates: {
    canonical: 'https://article-archive.app/content-hub/academic-citation-archived',
  },
};

export default function AcademicCitationArchivedPage() {
  const breadcrumbData = {
    items: [
      { name: 'Home', url: '/' },
      { name: 'Content Hub', url: '/content-hub' },
      { name: 'Academic Citation Archived', url: '/content-hub/academic-citation-archived' },
    ],
  };

  const articleData = {
    title: 'How to Properly Cite Archived Web Content in Academic Papers',
    description: 'A comprehensive guide to citing archived web content in various academic citation styles, including APA, MLA, Chicago, and Harvard formats.',
    author: 'Dr. Jennifer Martinez',
    authorType: 'Person',
    authorUrl: 'https://article-archive.app/authors/jennifer-martinez',
    publishDate: '2025-02-15T10:00:00Z',
    modifiedDate: '2025-02-18T14:30:00Z',
    image: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg',
    imageCaption: 'Academic citation and research',
    section: 'Academic',
    tags: ['academic citation', 'research methods', 'web archives', 'scholarly writing'],
    wordCount: 2100,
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
      id: 'digital-preservation-importance',
      title: 'Why Digital Preservation Matters in the Age of Disappearing Content',
      excerpt: 'An exploration of why web archiving and digital preservation are crucial for maintaining historical records, combating link rot, and ensuring long-term access to digital information.',
      category: 'Digital Preservation',
      readingTime: 11,
    },
    {
      id: 'top-archive-services',
      title: 'Top 10 Archive Services for Researchers',
      excerpt: 'A detailed comparison of the best web archiving services for academic research, including features, limitations, and specialized use cases for each service.',
      category: 'Tools',
      readingTime: 9,
    },
  ];

  // Citation examples data
  const citationStyles = [
    {
      name: "APA 7th Edition",
      examples: [
        {
          type: "Basic Web Page (Archived)",
          format: "Author, A. A. (Year, Month Day). Title of page. Site Name. Archive URL",
          example: "Smith, J. (2024, January 15). The impact of climate change on urban planning. Climate Policy Institute. https://web.archive.org/web/20240115103045/https://climatepolicy.org/urban-planning-report/",
          notes: "Include both the archive date (embedded in the Wayback Machine URL) and the site name. Use the archived URL, not the original."
        },
        {
          type: "News Article (Archived)",
          format: "Author, A. A. (Year, Month Day). Title of article. Publication Name. Archive URL",
          example: "Johnson, M. (2024, February 3). Tech companies face new regulations. The Washington Post. https://archive.is/2024.02.03-153045/https://www.washingtonpost.com/technology/2024/02/03/tech-regulations/",
          notes: "For news articles, include the publication name. If no author is listed, start with the title followed by the date."
        },
        {
          type: "Blog Post (Archived)",
          format: "Author, A. A. (Year, Month Day). Title of post [Blog post]. Blog Name. Archive URL",
          example: "Garcia, R. (2023, November 12). Advances in quantum computing [Blog post]. Quantum Computing Today. https://perma.cc/ABC1-XYZ2",
          notes: "Include [Blog post] after the title. For Perma.cc links, use the short form URL."
        }
      ]
    },
    {
      name: "MLA 9th Edition",
      examples: [
        {
          type: "Basic Web Page (Archived)",
          format: "Author's Last Name, First Name. \"Title of Page.\" Site Name, Day Month Year of publication, Archive URL. Accessed Day Month Year.",
          example: "Smith, John. \"The Impact of Climate Change on Urban Planning.\" Climate Policy Institute, 15 Jan. 2024, https://web.archive.org/web/20240115103045/https://climatepolicy.org/urban-planning-report/. Accessed 20 Feb. 2025.",
          notes: "MLA requires both the archive date and your access date. Italicize the site name."
        },
        {
          type: "News Article (Archived)",
          format: "Author's Last Name, First Name. \"Title of Article.\" Publication Name, Day Month Year of publication, Archive URL. Accessed Day Month Year.",
          example: "Johnson, Maria. \"Tech Companies Face New Regulations.\" The Washington Post, 3 Feb. 2024, https://archive.is/2024.02.03-153045/https://www.washingtonpost.com/technology/2024/02/03/tech-regulations/. Accessed 20 Feb. 2025.",
          notes: "Italicize the publication name. Include both original publication date and your access date."
        },
        {
          type: "Blog Post (Archived)",
          format: "Author's Last Name, First Name. \"Title of Post.\" Blog Name, Day Month Year of publication, Archive URL. Accessed Day Month Year.",
          example: "Garcia, Rafael. \"Advances in Quantum Computing.\" Quantum Computing Today, 12 Nov. 2023, https://perma.cc/ABC1-XYZ2. Accessed 20 Feb. 2025.",
          notes: "Italicize the blog name. For blogs, treat them similarly to websites but include the blog name."
        }
      ]
    },
    {
      name: "Chicago Style (17th Edition)",
      examples: [
        {
          type: "Basic Web Page (Archived) - Notes",
          format: "N: Author First Name Last Name, \"Title of Page,\" Site Name, publication date, archived at Archive URL.",
          example: "1. John Smith, \"The Impact of Climate Change on Urban Planning,\" Climate Policy Institute, January 15, 2024, archived at https://web.archive.org/web/20240115103045/https://climatepolicy.org/urban-planning-report/.",
          notes: "For Chicago notes style, use 'archived at' before the archive URL."
        },
        {
          type: "Basic Web Page (Archived) - Bibliography",
          format: "B: Last Name, First Name. \"Title of Page.\" Site Name. Publication date. Archived at Archive URL.",
          example: "Smith, John. \"The Impact of Climate Change on Urban Planning.\" Climate Policy Institute. January 15, 2024. Archived at https://web.archive.org/web/20240115103045/https://climatepolicy.org/urban-planning-report/.",
          notes: "For bibliography entries, invert the author's name and use periods instead of commas."
        },
        {
          type: "News Article (Archived) - Notes",
          format: "N: Author First Name Last Name, \"Title of Article,\" Publication Name, publication date, archived at Archive URL.",
          example: "2. Maria Johnson, \"Tech Companies Face New Regulations,\" The Washington Post, February 3, 2024, archived at https://archive.is/2024.02.03-153045/https://www.washingtonpost.com/technology/2024/02/03/tech-regulations/.",
          notes: "For news articles in notes, italicize the publication name."
        }
      ]
    },
    {
      name: "Harvard Style",
      examples: [
        {
          type: "Basic Web Page (Archived)",
          format: "Author's Last Name, Initial(s). (Year) 'Title of page', Site Name, archived at: Archive URL (Accessed: Day Month Year).",
          example: "Smith, J. (2024) 'The Impact of Climate Change on Urban Planning', Climate Policy Institute, archived at: https://web.archive.org/web/20240115103045/https://climatepolicy.org/urban-planning-report/ (Accessed: 20 February 2025).",
          notes: "Harvard style requires both 'archived at' and an access date. Use single quotes for the title."
        },
        {
          type: "News Article (Archived)",
          format: "Author's Last Name, Initial(s). (Year) 'Title of article', Publication Name, Day Month, archived at: Archive URL (Accessed: Day Month Year).",
          example: "Johnson, M. (2024) 'Tech Companies Face New Regulations', The Washington Post, 3 February, archived at: https://archive.is/2024.02.03-153045/https://www.washingtonpost.com/technology/2024/02/03/tech-regulations/ (Accessed: 20 February 2025).",
          notes: "For news articles, include the specific publication date after the publication name."
        },
        {
          type: "Blog Post (Archived)",
          format: "Author's Last Name, Initial(s). (Year) 'Title of post' [Blog post], Blog Name, Day Month, archived at: Archive URL (Accessed: Day Month Year).",
          example: "Garcia, R. (2023) 'Advances in Quantum Computing' [Blog post], Quantum Computing Today, 12 November, archived at: https://perma.cc/ABC1-XYZ2 (Accessed: 20 February 2025).",
          notes: "Include [Blog post] after the title to identify the type of source."
        }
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
          <Badge className="mb-4 bg-indigo-600">{articleData.section}</Badge>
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
              <span>February 15, 2025</span>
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
              Citing web content in academic papers presents unique challenges due to the ephemeral nature of online sources. Web pages can change or disappear entirely, undermining the verifiability of your research. This guide provides comprehensive instructions for properly citing archived web content across all major citation styles, ensuring your references remain accessible and verifiable.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6">
              <div className="flex">
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2 flex-shrink-0" />
                <p className="text-yellow-800 text-sm">
                  <strong>Why This Matters:</strong> Studies show that approximately 50% of web citations in academic papers become inaccessible within 10 years. Using archived versions in your citations helps combat this "link rot" problem and ensures the long-term integrity of your research.
                </p>
              </div>
            </div>

            <h2>Why Cite Archived Web Content?</h2>
            <p>
              Before diving into citation formats, it's important to understand why citing archived versions is crucial for academic integrity:
            </p>
            
            <ul>
              <li><strong>Permanence:</strong> Archives provide stable, permanent versions of web content</li>
              <li><strong>Verifiability:</strong> Readers can access your sources even if the original disappears</li>
              <li><strong>Academic Integrity:</strong> Proper citation demonstrates research rigor</li>
              <li><strong>Evidence Preservation:</strong> Archives capture the exact version you referenced</li>
              <li><strong>Future-Proofing:</strong> Your research remains verifiable for years to come</li>
            </ul>

            <h2>When to Use Archived Citations</h2>
            <p>
              You should cite archived versions of web content in these situations:
            </p>
            
            <ul>
              <li>When citing ephemeral content likely to change or disappear</li>
              <li>For sources critical to your argument or findings</li>
              <li>When referencing controversial or disputed information</li>
              <li>For content from unstable or non-institutional websites</li>
              <li>When institutional policies require archived citations</li>
              <li>When the original content is already unavailable</li>
            </ul>
            
            <p>
              For stable sources with persistent identifiers (like DOIs) or from established institutional repositories, archived versions may be less necessary but still beneficial.
            </p>

            <h2>How to Archive Web Content Before Citing</h2>
            <p>
              Before you can cite archived content, you need to create or find an archive:
            </p>
            
            <h3>Using the Wayback Machine</h3>
            <ol>
              <li>Visit <a href="https://web.archive.org/" target="_blank" rel="noopener noreferrer">web.archive.org</a></li>
              <li>Enter the URL you want to archive in the "Save Page Now" box</li>
              <li>Click "Save Page"</li>
              <li>Once archived, copy the resulting URL (it will begin with web.archive.org/web/)</li>
            </ol>
            
            <h3>Using Archive.is</h3>
            <ol>
              <li>Visit <a href="https://archive.is/" target="_blank" rel="noopener noreferrer">archive.is</a></li>
              <li>Enter the URL in the "My url is alive and I want to archive its content" box</li>
              <li>Click "Submit"</li>
              <li>Copy the resulting archive URL</li>
            </ol>
            
            <h3>Using Perma.cc (for Legal and Academic Citations)</h3>
            <ol>
              <li>Create an account at <a href="https://perma.cc/" target="_blank" rel="noopener noreferrer">perma.cc</a></li>
              <li>Enter the URL you want to archive</li>
              <li>Create the Perma Link</li>
              <li>Copy the resulting Perma.cc URL</li>
            </ol>
            
            <h3>Using Article Unlocker</h3>
            <ol>
              <li>Visit <Link href="/">Article Unlocker</Link></li>
              <li>Enter the URL you want to archive</li>
              <li>Use the "Archive" option</li>
              <li>Copy the resulting archive URL</li>
            </ol>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" />
                <p className="text-blue-800 text-sm">
                  <strong>Best Practice:</strong> Create archives at the time you access the source, not when you're finalizing your paper. This ensures you capture the exact version you used in your research.
                </p>
              </div>
            </div>

            <h2>Citation Formats by Style Guide</h2>
            <p>
              Different academic disciplines use different citation styles. Below are the correct formats for citing archived web content in the major style guides.
            </p>

            {citationStyles.map((style, styleIndex) => (
              <div key={styleIndex} className="mb-8">
                <h3>{style.name}</h3>
                
                {style.examples.map((example, exampleIndex) => (
                  <div key={exampleIndex} className="mb-6">
                    <h4 className="font-semibold text-gray-900">{example.type}</h4>
                    
                    <div className="bg-gray-50 p-4 rounded-md mb-2">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-sm font-medium text-gray-700">Format:</div>
                        <ClipboardCopyButton text={example.format} />
                      </div>
                      <p className="text-sm text-gray-800 font-mono">{example.format}</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-md mb-2">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-sm font-medium text-gray-700">Example:</div>
                        <ClipboardCopyButton text={example.example} />
                      </div>
                      <p className="text-sm text-gray-800 font-mono">{example.example}</p>
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      <strong>Notes:</strong> {example.notes}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <h2>Special Cases and Considerations</h2>
            
            <h3>Social Media Content</h3>
            <p>
              For archived social media content, follow the regular format for your citation style, but:
            </p>
            <ul>
              <li>Include the platform name (Twitter, Facebook, etc.)</li>
              <li>Use the archive URL instead of the original</li>
              <li>Include both the original post date and the archive date</li>
              <li>Mention that it's an archived version in the citation</li>
            </ul>
            
            <h3>Content Behind Paywalls</h3>
            <p>
              When citing archived content that was originally behind a paywall:
            </p>
            <ul>
              <li>Follow the standard format for your citation style</li>
              <li>Use the archive URL as the access point</li>
              <li>You may note that the original was behind a paywall (optional)</li>
              <li>Ensure you're using the archive for legitimate research purposes</li>
            </ul>
            
            <h3>Citing Multiple Versions</h3>
            <p>
              If you're comparing different versions of the same page:
            </p>
            <ul>
              <li>Create separate citations for each version</li>
              <li>Include the specific archive date for each version</li>
              <li>Clearly indicate in your text which version you're referencing</li>
              <li>Consider using the Wayback Machine's comparison feature in your research</li>
            </ul>

            <h2>Common Mistakes to Avoid</h2>
            <p>
              When citing archived web content, be careful to avoid these common errors:
            </p>
            
            <ul>
              <li><strong>Citing only the original URL</strong> when you actually used an archived version</li>
              <li><strong>Omitting the archive date</strong> or confusing it with your access date</li>
              <li><strong>Using the wrong archive URL format</strong> (e.g., the search page instead of the actual archive)</li>
              <li><strong>Failing to create an archive</strong> until after you've completed your research</li>
              <li><strong>Not checking that the archived version</strong> contains all the content you're citing</li>
              <li><strong>Inconsistent citation format</strong> across your paper</li>
            </ul>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
              <div className="flex">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2 flex-shrink-0" />
                <p className="text-green-800 text-sm">
                  <strong>Pro Tip:</strong> Create a spreadsheet to track your web sources with columns for the original URL, archive URL, date accessed, and date archived. This makes creating your references list much easier and helps ensure consistency.
                </p>
              </div>
            </div>

            <h2>Citation Management Software</h2>
            <p>
              Popular citation management tools can help with archived web citations:
            </p>
            
            <h3>Zotero</h3>
            <ul>
              <li>Use the Zotero Connector browser extension to save web pages</li>
              <li>Install the "Zotero Archive" plugin to automatically create web archives</li>
              <li>Manually add archive URLs to the "Extra" field</li>
              <li>Use the "Archived URL" field in newer Zotero versions</li>
            </ul>
            
            <h3>Mendeley</h3>
            <ul>
              <li>Save web pages using the Mendeley Web Importer</li>
              <li>Add the archive URL to the "Notes" field</li>
              <li>Manually edit the citation output to include the archive information</li>
            </ul>
            
            <h3>EndNote</h3>
            <ul>
              <li>Use the "Web Page" reference type</li>
              <li>Add the archive URL to the "URL" field</li>
              <li>Include archive information in the "Notes" field</li>
              <li>Manually edit the final citation if needed</li>
            </ul>

            <h2>Institutional Guidelines</h2>
            <p>
              Some institutions have specific requirements for citing archived web content:
            </p>
            
            <ul>
              <li><strong>Law Reviews:</strong> Many require Perma.cc links for all web citations</li>
              <li><strong>Some Universities:</strong> Have institutional policies requiring archived versions</li>
              <li><strong>Journals:</strong> May have specific formatting requirements in their submission guidelines</li>
              <li><strong>Government Agencies:</strong> Often have their own citation formats for archived content</li>
            </ul>
            
            <p>
              Always check your institution's or publisher's specific guidelines, as they may supersede general style guide recommendations.
            </p>

            <h2>Conclusion</h2>
            <p>
              Properly citing archived web content is an essential practice for maintaining the integrity and verifiability of academic research in the digital age. By creating archives of your sources and citing them correctly, you ensure that readers can access the exact content you referenced, even if the original disappears.
            </p>
            
            <p>
              This practice not only strengthens your own research but contributes to the broader scholarly ecosystem by preserving digital content for future researchers. As web content continues to grow more ephemeral, the importance of proper archiving and citation will only increase.
            </p>
            
            <p>
              Remember to create archives at the time you access sources, use the correct citation format for your discipline, and include all necessary information to allow readers to locate the exact version you referenced. With these practices, your research will stand on a solid foundation of verifiable evidence.
            </p>
          </div>
        </div>

        {/* Author Bio */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-indigo-600 font-bold text-xl">JM</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{articleData.author}</h3>
                <p className="text-gray-600 text-sm mb-2">Professor of Information Science</p>
                <p className="text-gray-500 text-sm">
                  Dr. Jennifer Martinez is a Professor of Information Science specializing in digital scholarship and academic publishing. She has published extensively on citation practices, digital preservation, and research methods, and currently teaches courses on scholarly communication at the University of Michigan.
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
            <Link href="/content-hub/future-of-news-access">
              <Button variant="outline" className="text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Article
              </Button>
            </Link>
            <Link href="/content-hub">
              <Button variant="outline" className="text-gray-600">
                Back to Content Hub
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

        {/* Citation Tools */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Helpful Citation Tools</h2>
          
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Link2 className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Perma.cc</h3>
                  <p className="text-gray-600 text-sm mb-2">Create permanent, citable archives of web pages specifically designed for academic and legal citations.</p>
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
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <BookOpen className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Zotero</h3>
                  <p className="text-gray-600 text-sm mb-2">Free reference management software with browser extension that can save web pages and generate citations in all major styles.</p>
                  <a 
                    href="https://www.zotero.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    zotero.org
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <FileText className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Citation Machine</h3>
                  <p className="text-gray-600 text-sm mb-2">Online tool that helps generate citations in multiple formats, including for archived web content.</p>
                  <a 
                    href="https://www.citationmachine.net/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    citationmachine.net
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Archive className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Article Unlocker</h3>
                  <p className="text-gray-600 text-sm mb-2">Create archives of web content and access archived versions for citation in your research.</p>
                  <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    article-archive.app
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mb-16">
          <Card className="p-8 bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Strengthen Your Academic Citations
            </h3>
            <p className="text-gray-600 mb-6">
              Use Article Unlocker to create permanent archives of your web sources and ensure the integrity of your academic citations.
            </p>
            <Link href="/">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                <Link2 className="h-4 w-4 mr-2" />
                Start Archiving Sources
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
}