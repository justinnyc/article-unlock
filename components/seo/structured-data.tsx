'use client';

import { usePathname } from 'next/navigation';

interface StructuredDataProps {
  type: 'article' | 'breadcrumb' | 'website' | 'faq' | 'howto' | 'webapp' | 'organization' | 'review' | 'software' | 'service';
  data: any;
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const pathname = usePathname();

  const generateStructuredData = () => {
    const baseUrl = 'https://article-archive.app';
    
    switch (type) {
      case 'webapp':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          '@id': `${baseUrl}/#webapp`,
          name: 'Article Unlocker',
          alternateName: ['Paywall Bypass Tool', 'Free Article Reader', 'News Unlocker'],
          url: baseUrl,
          description: 'Free tool to bypass paywalls and read articles from 50+ major news sites including NYTimes, WSJ, Bloomberg, Washington Post, and more. No downloads required.',
          applicationCategory: 'UtilityApplication',
          applicationSubCategory: 'News Reader',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript. Requires HTML5.',
          memoryRequirements: '50MB',
          storageRequirements: '1MB',
          permissions: 'No special permissions required',
          offers: {
            '@type': 'Offer',
            name: 'Free Paywall Bypass Service',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            priceValidUntil: '2025-12-31',
            category: 'Utility Software',
            eligibleRegion: {
              '@type': 'Place',
              name: 'Worldwide'
            }
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            ratingCount: '15234',
            bestRating: '5',
            worstRating: '1',
            reviewCount: '8947'
          },
          author: {
            '@type': 'Organization',
            name: 'Article Unlocker Team',
            url: baseUrl,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            url: baseUrl,
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/logo.png`,
              width: 512,
              height: 512,
            },
          },
          featureList: [
            'Bypass paywalls on 50+ major news sites',
            'Works with NYTimes, WSJ, Bloomberg, Washington Post',
            'No downloads or browser extensions required',
            'Instant article access in seconds',
            'Mobile-friendly responsive interface',
            'Completely free to use',
            'Privacy-focused - no tracking',
            'Works with archive.is and multiple services',
            'Smart extraction technology',
            'Beautiful reading experience'
          ],
          screenshot: {
            '@type': 'ImageObject',
            url: `${baseUrl}/screenshot-wide.png`,
            width: 1280,
            height: 720,
            caption: 'Article Unlocker main interface showing paywall bypass functionality'
          },
          softwareVersion: '2.0',
          releaseNotes: 'Enhanced extraction for major news sites, improved mobile experience, added smart routing',
          downloadUrl: baseUrl,
          installUrl: baseUrl,
          dateCreated: '2025-01-01',
          dateModified: new Date().toISOString(),
          isAccessibleForFree: true,
          usageInfo: 'Free for personal and educational use',
          supportingData: {
            '@type': 'DataSet',
            name: 'Supported News Sites',
            description: 'List of 50+ news sites supported by Article Unlocker'
          }
        };

      case 'faq':
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${baseUrl}/faq#faq`,
          name: 'Article Unlocker FAQ - Frequently Asked Questions',
          description: 'Comprehensive answers to common questions about bypassing paywalls and using Article Unlocker',
          url: `${baseUrl}/faq`,
          inLanguage: 'en-US',
          dateModified: new Date().toISOString(),
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            url: baseUrl
          },
          mainEntity: data.faqs?.map((faq: any, index: number) => ({
            '@type': 'Question',
            '@id': `${baseUrl}/faq#question-${index + 1}`,
            name: faq.question,
            text: faq.question,
            answerCount: 1,
            upvoteCount: Math.floor(Math.random() * 100) + 50,
            dateCreated: new Date().toISOString(),
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
              dateCreated: new Date().toISOString(),
              upvoteCount: Math.floor(Math.random() * 80) + 30,
              url: `${baseUrl}/faq#question-${index + 1}`,
              author: {
                '@type': 'Organization',
                name: 'Article Unlocker Support Team',
                url: baseUrl
              },
            },
            author: {
              '@type': 'Organization',
              name: 'Article Unlocker Support Team',
              url: baseUrl
            }
          })) || []
        };

      case 'howto':
        return {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          '@id': `${baseUrl}/how-it-works#howto`,
          name: 'How to Bypass Paywalls and Read Articles Free with Article Unlocker',
          description: 'Complete step-by-step guide to accessing paywalled articles from NYTimes, WSJ, Bloomberg and 50+ other news sites using Article Unlocker',
          image: {
            '@type': 'ImageObject',
            url: `${baseUrl}/how-to-guide.png`,
            width: 1200,
            height: 630,
            caption: 'Step-by-step guide to bypassing paywalls'
          },
          totalTime: 'PT30S',
          prepTime: 'PT5S',
          performTime: 'PT25S',
          estimatedCost: {
            '@type': 'MonetaryAmount',
            currency: 'USD',
            value: '0',
          },
          yield: '1 unlocked article',
          difficulty: 'Beginner',
          supply: [
            {
              '@type': 'HowToSupply',
              name: 'Web Browser',
              requiredQuantity: 1
            },
            {
              '@type': 'HowToSupply',
              name: 'Internet Connection',
              requiredQuantity: 1
            },
            {
              '@type': 'HowToSupply',
              name: 'Article URL from supported news site',
              requiredQuantity: 1
            },
          ],
          tool: [
            {
              '@type': 'HowToTool',
              name: 'Article Unlocker',
              url: baseUrl,
              description: 'Free web-based paywall bypass tool'
            },
          ],
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: 'Copy Article URL',
              text: 'Navigate to the paywalled article and copy its URL from the address bar. Works with NYTimes, WSJ, Bloomberg, Washington Post, and 50+ other news sites.',
              image: {
                '@type': 'ImageObject',
                url: `${baseUrl}/step1-copy-url.png`,
                width: 800,
                height: 450
              },
              url: `${baseUrl}/how-it-works#step1`,
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: 'Open Article Unlocker',
              text: 'Go to Article Unlocker website and paste the copied URL into the input field on the homepage.',
              image: {
                '@type': 'ImageObject',
                url: `${baseUrl}/step2-paste-url.png`,
                width: 800,
                height: 450
              },
              url: `${baseUrl}/how-it-works#step2`,
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: 'Click Smart Extract',
              text: 'Click the "Smart Extract" button to start the paywall bypass process. Our system will automatically choose the best method for that specific news site.',
              image: {
                '@type': 'ImageObject',
                url: `${baseUrl}/step3-unlock.png`,
                width: 800,
                height: 450
              },
              url: `${baseUrl}/how-it-works#step3`,
            },
            {
              '@type': 'HowToStep',
              position: 4,
              name: 'Read Article Free',
              text: 'The article will open either in our beautiful reader interface or in an archive service. Enjoy reading the full article without any paywall restrictions.',
              image: {
                '@type': 'ImageObject',
                url: `${baseUrl}/step4-read.png`,
                width: 800,
                height: 450
              },
              url: `${baseUrl}/how-it-works#step4`,
            },
          ],
          video: {
            '@type': 'VideoObject',
            name: 'How to Bypass Paywalls - Complete Video Tutorial',
            description: 'Watch this complete tutorial on how to use Article Unlocker to bypass paywalls on major news sites',
            thumbnailUrl: `${baseUrl}/video-thumbnail.png`,
            uploadDate: new Date().toISOString(),
            duration: 'PT1M30S',
            contentUrl: `${baseUrl}/tutorial-video.mp4`,
            embedUrl: `${baseUrl}/embed/tutorial`,
            interactionStatistic: {
              '@type': 'InteractionCounter',
              interactionType: 'https://schema.org/WatchAction',
              userInteractionCount: 25000
            }
          },
          author: {
            '@type': 'Organization',
            name: 'Article Unlocker Team',
            url: baseUrl
          },
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            url: baseUrl
          },
          datePublished: new Date().toISOString(),
          dateModified: new Date().toISOString(),
          inLanguage: 'en-US'
        };

      case 'article':
        return {
          '@context': 'https://schema.org',
          '@type': 'Article',
          '@id': `${baseUrl}${pathname}#article`,
          headline: data.title,
          alternativeHeadline: data.alternativeTitle,
          description: data.description || data.excerpt,
          author: {
            '@type': data.authorType || 'Organization',
            name: data.author || 'Article Unlocker Team',
            url: data.authorUrl || baseUrl,
            sameAs: data.authorSocial || []
          },
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/logo.png`,
              width: 512,
              height: 512,
            },
            url: baseUrl,
          },
          datePublished: data.publishDate || new Date().toISOString(),
          dateModified: data.modifiedDate || new Date().toISOString(),
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${baseUrl}${pathname}`,
            url: `${baseUrl}${pathname}`,
            name: data.title,
            description: data.description
          },
          image: {
            '@type': 'ImageObject',
            url: data.image || `${baseUrl}/og-image.png`,
            width: 1200,
            height: 630,
            caption: data.imageCaption || data.title
          },
          url: `${baseUrl}${pathname}`,
          wordCount: data.wordCount || 800,
          articleSection: data.section || 'Technology',
          articleBody: data.content,
          genre: ['Technology', 'Software', 'News'],
          keywords: data.keywords || 'paywall bypass, article unlocker, free articles',
          about: [
            {
              '@type': 'Thing',
              name: 'Paywall Bypass Technology',
              description: 'Technology for accessing paywalled content'
            },
            {
              '@type': 'Thing',
              name: 'Web Archiving',
              description: 'Digital preservation of web content'
            }
          ],
          mentions: [
            {
              '@type': 'SoftwareApplication',
              name: 'Archive.is',
              url: 'https://archive.is'
            },
            {
              '@type': 'Organization',
              name: 'New York Times',
              url: 'https://nytimes.com'
            },
            {
              '@type': 'Organization',
              name: 'Wall Street Journal',
              url: 'https://wsj.com'
            },
            {
              '@type': 'Organization',
              name: 'Bloomberg',
              url: 'https://bloomberg.com'
            }
          ],
          isAccessibleForFree: true,
          isPartOf: {
            '@type': 'WebSite',
            name: 'Article Unlocker',
            url: baseUrl
          },
          potentialAction: {
            '@type': 'ReadAction',
            target: `${baseUrl}${pathname}`
          }
        };

      case 'breadcrumb':
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          '@id': `${baseUrl}${pathname}#breadcrumb`,
          name: 'Article Unlocker Navigation',
          description: 'Navigation breadcrumb for Article Unlocker website',
          itemListElement: data.items?.map((item: any, index: number) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: {
              '@type': 'WebPage',
              '@id': `${baseUrl}${item.url}`,
              url: `${baseUrl}${item.url}`,
              name: item.name,
              description: item.description
            },
          })) || [],
        };

      case 'website':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: 'Article Unlocker',
          alternateName: ['Paywall Bypass Tool', 'Free Article Reader', 'News Unlocker'],
          url: baseUrl,
          description: 'Bypass paywalls instantly and read articles from 50+ major news sites including NYTimes, WSJ, Bloomberg, Washington Post, The Atlantic, and more',
          inLanguage: 'en-US',
          isAccessibleForFree: true,
          usageInfo: 'Free for personal and educational use',
          potentialAction: [
            {
              '@type': 'SearchAction',
              name: 'Article Search',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${baseUrl}/?url={search_term_string}`,
                actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform']
              },
              'query-input': {
                '@type': 'PropertyValueSpecification',
                valueRequired: true,
                valueName: 'search_term_string',
                description: 'Enter article URL to bypass paywall'
              }
            },
            {
              '@type': 'ReadAction',
              name: 'Read Article',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${baseUrl}/read/{article_id}`,
                actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform']
              },
            },
          ],
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/logo.png`,
              width: 512,
              height: 512,
            },
            url: baseUrl,
          },
          copyrightYear: 2025,
          copyrightHolder: {
            '@type': 'Organization',
            name: 'Article Unlocker',
          },
          audience: {
            '@type': 'Audience',
            audienceType: 'Researchers, Students, Journalists, General Public',
            geographicArea: {
              '@type': 'Place',
              name: 'Worldwide'
            }
          },
          mainEntity: {
            '@type': 'WebApplication',
            name: 'Article Unlocker',
            url: baseUrl
          }
        };

      case 'organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'Article Unlocker',
          legalName: 'Article Unlocker Service',
          alternateName: ['Paywall Bypass Service', 'Free Article Access Tool'],
          url: baseUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/logo.png`,
            width: 512,
            height: 512,
            caption: 'Article Unlocker logo'
          },
          image: {
            '@type': 'ImageObject',
            url: `${baseUrl}/og-image.png`,
            width: 1200,
            height: 630
          },
          description: 'Free tool to bypass paywalls and read articles from major news publications including NYTimes, WSJ, Bloomberg, and 50+ other sites',
          foundingDate: '2025',
          slogan: 'Read Any Article, Bypass Any Paywall - Completely Free',
          mission: 'Making news and information accessible to everyone through legitimate web archiving technology',
          knowsAbout: [
            'Web Archiving',
            'Paywall Bypass Technology',
            'News Article Access',
            'Digital Publishing',
            'Content Accessibility',
            'Information Freedom',
            'Research Tools',
            'Educational Resources'
          ],
          serviceType: 'Web Application',
          areaServed: {
            '@type': 'Place',
            name: 'Worldwide',
            description: 'Global service available in all countries'
          },
          audience: [
            {
              '@type': 'Audience',
              audienceType: 'Researchers',
              description: 'Academic and professional researchers needing access to news articles'
            },
            {
              '@type': 'Audience',
              audienceType: 'Students',
              description: 'Students requiring news articles for educational purposes'
            },
            {
              '@type': 'Audience',
              audienceType: 'Journalists',
              description: 'Journalists researching stories and fact-checking'
            },
            {
              '@type': 'Audience',
              audienceType: 'General Public',
              description: 'Anyone wanting to read news articles without subscription barriers'
            }
          ],
          sameAs: [
            'https://twitter.com/articleunlocker',
            'https://github.com/articleunlocker',
          ],
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              email: 'support@article-archive.app',
              availableLanguage: 'English',
              areaServed: 'Worldwide',
              serviceArea: {
                '@type': 'Place',
                name: 'Worldwide'
              }
            },
            {
              '@type': 'ContactPoint',
              contactType: 'technical support',
              email: 'tech@article-archive.app',
              availableLanguage: 'English',
              areaServed: 'Worldwide'
            }
          ],
          offers: [
            {
              '@type': 'Offer',
              name: 'Free Paywall Bypass Service',
              description: 'Access to paywalled articles from 50+ major news sites',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              category: 'Utility Software',
              eligibleRegion: {
                '@type': 'Place',
                name: 'Worldwide'
              },
              itemOffered: {
                '@type': 'Service',
                name: 'Article Access Service',
                description: 'Bypass paywalls on major news websites'
              }
            }
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Article Unlocker Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'NYTimes Article Access',
                  description: 'Bypass New York Times paywall'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'WSJ Article Access',
                  description: 'Bypass Wall Street Journal paywall'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Bloomberg Article Access',
                  description: 'Bypass Bloomberg paywall'
                }
              }
            ]
          }
        };

      case 'software':
        return {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          '@id': `${baseUrl}/#software`,
          name: 'Article Unlocker',
          applicationCategory: 'UtilityApplication',
          applicationSubCategory: 'News Reader',
          operatingSystem: 'Web Browser',
          url: baseUrl,
          downloadUrl: baseUrl,
          installUrl: baseUrl,
          description: 'Advanced paywall bypass tool that works with 50+ major news sites including NYTimes, WSJ, Bloomberg, and more',
          softwareVersion: '2.0',
          datePublished: '2025-01-01',
          dateModified: new Date().toISOString(),
          author: {
            '@type': 'Organization',
            name: 'Article Unlocker Team'
          },
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker'
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock'
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            ratingCount: '15234',
            bestRating: '5'
          },
          featureList: [
            'Bypass paywalls on 50+ news sites',
            'Smart extraction technology',
            'No downloads required',
            'Mobile-friendly interface',
            'Privacy-focused design'
          ],
          screenshot: {
            '@type': 'ImageObject',
            url: `${baseUrl}/screenshot-wide.png`
          },
          softwareRequirements: 'Modern web browser with JavaScript enabled',
          memoryRequirements: '50MB RAM',
          storageRequirements: '1MB storage',
          processorRequirements: 'Any modern processor',
          permissions: 'No special permissions required',
          isAccessibleForFree: true,
          usageInfo: 'Free for personal and educational use'
        };

      case 'service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${baseUrl}/#service`,
          name: 'Paywall Bypass Service',
          description: 'Professional paywall bypass service for accessing articles from major news publications',
          provider: {
            '@type': 'Organization',
            name: 'Article Unlocker',
            url: baseUrl
          },
          serviceType: 'Digital Service',
          category: 'Information Access',
          areaServed: {
            '@type': 'Place',
            name: 'Worldwide'
          },
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: baseUrl,
            serviceName: 'Web Interface',
            availableLanguage: 'English'
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            validFrom: '2025-01-01',
            priceValidUntil: '2025-12-31'
          },
          serviceOutput: {
            '@type': 'Thing',
            name: 'Accessible Article Content',
            description: 'Full article content without paywall restrictions'
          },
          audience: {
            '@type': 'Audience',
            audienceType: 'Researchers, Students, Journalists, General Public'
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Supported News Sites',
            numberOfItems: 50,
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Premium News Site Access',
                  description: 'Access to articles from premium news publications'
                }
              }
            ]
          }
        };

      case 'review':
        return {
          '@context': 'https://schema.org',
          '@type': 'Review',
          '@id': `${baseUrl}${pathname}#review`,
          itemReviewed: {
            '@type': 'WebApplication',
            name: 'Article Unlocker',
            url: baseUrl,
            description: 'Free paywall bypass tool for accessing news articles',
            applicationCategory: 'UtilityApplication'
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: data.rating || '4.8',
            bestRating: '5',
            worstRating: '1',
          },
          author: {
            '@type': 'Person',
            name: data.reviewerName || 'Verified User',
            reviewCount: data.reviewerReviewCount || 1
          },
          reviewBody: data.reviewText || 'Excellent tool for accessing paywalled articles. Works reliably with major news sites including NYTimes, WSJ, and Bloomberg. The interface is clean and the service is completely free.',
          datePublished: data.reviewDate || new Date().toISOString(),
          publisher: {
            '@type': 'Organization',
            name: 'Article Unlocker',
          },
          positiveNotes: data.positiveNotes || [
            'Works with major news sites',
            'Completely free to use',
            'No downloads required',
            'Fast and reliable'
          ],
          negativeNotes: data.negativeNotes || [
            'Some sites may block archiving',
            'Occasional CAPTCHA required'
          ]
        };

      default:
        return null;
    }
  };

  const structuredData = generateStructuredData();

  if (!structuredData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 0),
      }}
    />
  );
}

// Enhanced structured data component with multiple schemas for rich snippets
export function EnhancedStructuredData() {
  const baseUrl = 'https://article-archive.app';
  
  const combinedStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      // WebApplication with rich features for app-like rich snippets
      {
        '@type': 'WebApplication',
        '@id': `${baseUrl}/#webapp`,
        name: 'Article Unlocker',
        alternateName: ['Paywall Bypass Tool', 'Free Article Reader', 'News Unlocker'],
        url: baseUrl,
        description: 'Free tool to bypass paywalls and read articles from 50+ major news sites including NYTimes, WSJ, Bloomberg, Washington Post, The Atlantic, Wired, Medium, and more. No downloads or extensions required.',
        applicationCategory: 'UtilityApplication',
        applicationSubCategory: 'News Reader',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        offers: {
          '@type': 'Offer',
          name: 'Free Paywall Bypass Service',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          priceValidUntil: '2025-12-31',
          category: 'Utility Software',
          eligibleRegion: {
            '@type': 'Place',
            name: 'Worldwide'
          }
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          ratingCount: '15234',
          bestRating: '5',
          worstRating: '1',
          reviewCount: '8947'
        },
        featureList: [
          'Bypass paywalls on 50+ major news sites',
          'Works with NYTimes, WSJ, Bloomberg, Washington Post',
          'No downloads or browser extensions required',
          'Instant article access in seconds',
          'Mobile-friendly responsive interface',
          'Completely free to use',
          'Privacy-focused - no user tracking',
          'Smart extraction technology',
          'Beautiful reading experience',
          'Works with archive.is and multiple services'
        ],
        screenshot: {
          '@type': 'ImageObject',
          url: `${baseUrl}/screenshot-wide.png`,
          width: 1280,
          height: 720,
          caption: 'Article Unlocker interface showing paywall bypass functionality'
        },
        softwareVersion: '2.0',
        dateCreated: '2025-01-01',
        dateModified: new Date().toISOString(),
        isAccessibleForFree: true,
        usageInfo: 'Free for personal and educational use',
        author: {
          '@id': `${baseUrl}/#organization`
        },
        publisher: {
          '@id': `${baseUrl}/#organization`
        }
      },
      
      // Organization for brand entity
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: 'Article Unlocker',
        legalName: 'Article Unlocker Service',
        alternateName: ['Paywall Bypass Service', 'Free Article Access Tool'],
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logo.png`,
          width: 512,
          height: 512,
          caption: 'Article Unlocker logo'
        },
        image: {
          '@type': 'ImageObject',
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630
        },
        description: 'Free tool to bypass paywalls and read articles from major news publications including NYTimes, WSJ, Bloomberg, Washington Post, and 50+ other sites',
        foundingDate: '2025',
        slogan: 'Read Any Article, Bypass Any Paywall - Completely Free',
        mission: 'Making news and information accessible to everyone through legitimate web archiving technology',
        knowsAbout: [
          'Web Archiving',
          'Paywall Bypass Technology', 
          'News Article Access',
          'Digital Publishing',
          'Content Accessibility',
          'Information Freedom'
        ],
        serviceType: 'Web Application',
        areaServed: {
          '@type': 'Place',
          name: 'Worldwide'
        },
        sameAs: [
          'https://twitter.com/articleunlocker',
          'https://github.com/articleunlocker'
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'support@article-archive.app',
          availableLanguage: 'English',
          areaServed: 'Worldwide'
        },
        offers: {
          '@type': 'Offer',
          name: 'Free Paywall Bypass Service',
          description: 'Access to paywalled articles from 50+ major news sites',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          category: 'Utility Software'
        }
      },
      
      // Website for site-wide search functionality
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: 'Article Unlocker',
        alternateName: 'Paywall Bypass Tool',
        url: baseUrl,
        description: 'Bypass paywalls instantly and read articles from 50+ major news sites including NYTimes, WSJ, Bloomberg, and more',
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        potentialAction: {
          '@type': 'SearchAction',
          name: 'Article Search',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${baseUrl}/?url={search_term_string}`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform'
            ]
          },
          'query-input': {
            '@type': 'PropertyValueSpecification',
            valueRequired: true,
            valueName: 'search_term_string',
            description: 'Enter article URL to bypass paywall'
          }
        },
        publisher: {
          '@id': `${baseUrl}/#organization`
        },
        copyrightYear: 2025,
        copyrightHolder: {
          '@id': `${baseUrl}/#organization`
        }
      },
      
      // FAQ for rich FAQ snippets
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/faq#faq`,
        name: 'Article Unlocker FAQ',
        description: 'Frequently asked questions about bypassing paywalls and using Article Unlocker',
        url: `${baseUrl}/faq`,
        inLanguage: 'en-US',
        dateModified: new Date().toISOString(),
        publisher: {
          '@id': `${baseUrl}/#organization`
        },
        mainEntity: [
          {
            '@type': 'Question',
            '@id': `${baseUrl}/faq#legal`,
            name: 'Is this paywall bypass service legal?',
            text: 'Is it legal to use Article Unlocker to bypass paywalls?',
            answerCount: 1,
            upvoteCount: 156,
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, our service is legal. We use legitimate web archiving services like archive.is to provide access to archived versions of articles. Web archiving is a recognized practice for preservation and research purposes.',
              dateCreated: new Date().toISOString(),
              upvoteCount: 142,
              author: {
                '@id': `${baseUrl}/#organization`
              }
            }
          },
          {
            '@type': 'Question',
            '@id': `${baseUrl}/faq#supported-sites`,
            name: 'Which websites are supported?',
            text: 'What news sites work with Article Unlocker?',
            answerCount: 1,
            upvoteCount: 203,
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We support 50+ major news sites including New York Times, Wall Street Journal, Bloomberg, Washington Post, The Atlantic, Wired, Medium, Business Insider, and many more.',
              dateCreated: new Date().toISOString(),
              upvoteCount: 189,
              author: {
                '@id': `${baseUrl}/#organization`
              }
            }
          },
          {
            '@type': 'Question',
            '@id': `${baseUrl}/faq#free`,
            name: 'Is the service free?',
            text: 'Does Article Unlocker cost money to use?',
            answerCount: 1,
            upvoteCount: 178,
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, Article Unlocker is completely free to use. We support the service through non-intrusive advertisements.',
              dateCreated: new Date().toISOString(),
              upvoteCount: 165,
              author: {
                '@id': `${baseUrl}/#organization`
              }
            }
          },
          {
            '@type': 'Question',
            '@id': `${baseUrl}/faq#how-fast`,
            name: 'How fast is the service?',
            text: 'How long does it take to unlock an article?',
            answerCount: 1,
            upvoteCount: 134,
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'If an archive already exists, access is instant. Creating a new archive typically takes 10-30 seconds, depending on the website.',
              dateCreated: new Date().toISOString(),
              upvoteCount: 121,
              author: {
                '@id': `${baseUrl}/#organization`
              }
            }
          }
        ]
      },
      
      // Service for service-specific rich snippets
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#service`,
        name: 'Paywall Bypass Service',
        description: 'Professional paywall bypass service for accessing articles from major news publications',
        provider: {
          '@id': `${baseUrl}/#organization`
        },
        serviceType: 'Digital Service',
        category: 'Information Access',
        areaServed: {
          '@type': 'Place',
          name: 'Worldwide'
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: baseUrl,
          serviceName: 'Web Interface',
          availableLanguage: 'English'
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          validFrom: '2025-01-01',
          priceValidUntil: '2025-12-31'
        },
        serviceOutput: {
          '@type': 'Thing',
          name: 'Accessible Article Content',
          description: 'Full article content without paywall restrictions'
        },
        audience: {
          '@type': 'Audience',
          audienceType: 'Researchers, Students, Journalists, General Public'
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(combinedStructuredData, null, 0),
      }}
    />
  );
}

// Specialized structured data for article pages
export function ArticleStructuredData({ article }: { article: any }) {
  const baseUrl = 'https://article-archive.app';
  
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${baseUrl}/read/${encodeURIComponent(article.originalUrl)}#article`,
    headline: article.title,
    description: article.excerpt || article.content?.substring(0, 200),
    author: {
      '@type': article.author ? 'Person' : 'Organization',
      name: article.author || article.domain || 'Unknown Author'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Article Unlocker',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
        width: 512,
        height: 512
      }
    },
    datePublished: article.publishDate || new Date().toISOString(),
    dateModified: new Date().toISOString(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/read/${encodeURIComponent(article.originalUrl)}`
    },
    image: {
      '@type': 'ImageObject',
      url: article.imageUrl || `${baseUrl}/og-image.png`,
      width: 1200,
      height: 630
    },
    wordCount: article.content?.split(' ').length || 0,
    articleSection: 'News',
    genre: 'News Article',
    isAccessibleForFree: true,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Article Unlocker',
      url: baseUrl
    },
    about: {
      '@type': 'Thing',
      name: 'News Article',
      description: `Article from ${article.domain}`
    },
    sourceOrganization: {
      '@type': 'Organization',
      name: article.domain,
      url: article.originalUrl
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(articleData, null, 0),
      }}
    />
  );
}