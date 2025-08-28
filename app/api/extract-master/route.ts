// Master extraction endpoint that delegates to extract-content API
// Provides unified interface for article content extraction
import { imageExtractor } from '@/lib/image-extractor';

export async function POST(request: Request) {
  const startTime = Date.now();
  
  try {
    const { url } = await request.json();
    
    if (!url) {
      return Response.json(
        { 
          error: 'URL is required',
          responseTime: Date.now() - startTime
        },
        { status: 400 }
      );
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      return Response.json(
        { 
          error: 'Invalid URL format',
          responseTime: Date.now() - startTime
        },
        { status: 400 }
      );
    }

    // Route Business Insider requests to specialized endpoint
    const domain = new URL(url).hostname.replace('www.', '');
    if (domain === 'businessinsider.com') {
      try {
        const biResponse = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/extract-businessinsider`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url })
        });

        const biData = await biResponse.json();
        
        if (biResponse.ok && biData.success) {
          // Normalize Business Insider response to match extract-master format
          return Response.json({
            success: true,
            url,
            title: biData.article?.title || biData.title,
            content: biData.article?.content || biData.content,
            author: biData.article?.author || biData.author,
            publishedAt: biData.article?.publishDate || biData.publishedAt,
            domain: 'businessinsider.com',
            imageUrl: biData.article?.imageUrl || biData.imageUrl,
            responseTime: Date.now() - startTime,
            confidence: 90,
            extractionMethod: 'Business Insider Specialized'
          });
        }
        // If Business Insider extraction fails, fall through to generic extraction
      } catch (biError) {
        console.error('Business Insider extraction failed, falling back to generic:', biError);
        // Fall through to generic extraction
      }
    }

    // Call the extract-content API internally
    const extractResponse = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/extract-content`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url })
    });

    const extractData = await extractResponse.json();
    const responseTime = Date.now() - startTime;

    if (extractResponse.ok && extractData.success) {
      // Try to extract a better image if none was found
      let finalImageUrl = extractData.article?.imageUrl;
      
      if (!finalImageUrl) {
        try {
          const imageResult = await imageExtractor.extractImage(url);
          if (imageResult.success && imageResult.image) {
            finalImageUrl = imageResult.image.url;
          } else if (imageResult.fallbackImage) {
            finalImageUrl = imageResult.fallbackImage;
          }
        } catch (imageError) {
          console.error('Image extraction failed:', imageError);
        }
      }
      
      // Return successful extraction
      return Response.json({
        success: true,
        url,
        title: extractData.article?.title || extractData.title,
        content: extractData.article?.content || extractData.content,
        author: extractData.article?.author || extractData.author,
        publishedAt: extractData.article?.publishDate || extractData.publishedAt,
        domain: extractData.article?.domain || extractData.domain,
        imageUrl: finalImageUrl,
        responseTime,
        isPartial: extractData.isPartial,
        warning: extractData.warning,
        confidence: extractData.isPartial ? 65 : 85,
        extractionMethod: extractData.sourceUsed || 'Internal'
      });
    } else {
      // Handle extraction failure with fallback options
      return Response.json({
        success: false,
        error: extractData.error || 'Unable to extract article content',
        url,
        responseTime,
        fallbackOptions: [
          'Try using Archive.today',
          'Try using Wayback Machine',
          'Contact support for help'
        ]
      }, { status: extractResponse.status || 422 });
    }

  } catch (error: any) {
    const responseTime = Date.now() - startTime;
    
    return Response.json(
      { 
        success: false,
        error: error.message || 'An unexpected error occurred',
        responseTime,
        fallbackOptions: [
          'Try using Archive.today',
          'Try using Wayback Machine',
          'Contact support for help'
        ]
      },
      { status: 500 }
    );
  }
}