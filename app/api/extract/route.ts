import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    // For production, return a response that tells client to use external services
    return NextResponse.json({
      success: false,
      requiresExternalView: true,
      message: 'Please use the external archive services provided',
      fallbackServices: [
        {
          name: 'RemovePaywall',
          url: `https://www.removepaywall.com/${url.replace(/^https?:\/\//, '')}`,
        },
        {
          name: 'Archive.is',
          url: `https://archive.is/?run=1&url=${encodeURIComponent(url)}`,
        }
      ]
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}