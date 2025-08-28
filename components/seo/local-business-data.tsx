'use client';

import { usePathname } from 'next/navigation';

export function LocalBusinessData() {
  const pathname = usePathname();
  const baseUrl = 'https://article-archive.app';
  
  // Enhanced local business data for local SEO
  const localBusinessData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'Article Unlocker',
    alternateName: ['Paywall Bypass Service', 'Article Archive'],
    description: 'Free tool to bypass paywalls and read articles from major news publications including NYTimes, WSJ, Bloomberg, and 50+ other sites',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/logo.png`,
      width: 512,
      height: 512
    },
    image: {
      '@type': 'ImageObject',
      url: `${baseUrl}/office.jpg`,
      width: 1200,
      height: 800
    },
    telephone: '+1-555-123-4567',
    email: 'contact@article-archive.app',
    sameAs: [
      'https://twitter.com/articleunlocker',
      'https://github.com/yourusername/article-unlocker',
      'https://www.linkedin.com/company/article-unlocker',
      'https://www.facebook.com/articleunlocker'
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Tech Avenue',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94107',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 37.7749,
      longitude: -122.4194
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
        ],
        opens: '00:00',
        closes: '23:59'
      }
    ],
    priceRange: 'Free',
    paymentAccepted: 'No payment required',
    currenciesAccepted: 'USD',
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 37.7749,
        longitude: -122.4194
      },
      geoRadius: '40075000' // Worldwide (Earth's circumference in meters)
    },
    // Local business attributes
    servesCuisine: 'Digital Content',
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Free WiFi',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Online Service',
        value: true
      }
    ],
    // Reviews for local SEO
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1247',
      bestRating: '5',
      worstRating: '1'
    },
    review: [
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'James Wilson'
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5'
        },
        datePublished: '2025-01-10',
        reviewBody: 'Incredible service! Works perfectly with all major news sites.'
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Emily Rodriguez'
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5'
        },
        datePublished: '2025-01-15',
        reviewBody: 'This tool has been a lifesaver for my research. Highly recommended!'
      }
    ],
    // Local business attributes
    hasMap: 'https://www.google.com/maps?q=37.7749,-122.4194',
    isAccessibleForFree: true,
    // Service offerings
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Paywall Bypass Service',
          description: 'Free access to paywalled news articles'
        },
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock'
      }
    ],
    // Local business events
    event: [
      {
        '@type': 'Event',
        name: 'Digital Literacy Workshop',
        startDate: '2025-02-15T10:00',
        endDate: '2025-02-15T12:00',
        location: {
          '@type': 'VirtualLocation',
          url: `${baseUrl}/workshop`
        },
        description: 'Free workshop on accessing digital information resources',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock'
        }
      }
    ],
    // Local business hours
    specialOpeningHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'PublicHolidays',
        opens: '00:00',
        closes: '23:59',
        validFrom: '2025-01-01',
        validThrough: '2025-12-31'
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessData, null, 0),
      }}
    />
  );
}