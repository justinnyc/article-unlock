import { NextRequest, NextResponse } from 'next/server';
import { trendingCache } from '@/lib/trending-cache';

export async function GET(request: NextRequest) {
  try {
    const cacheStatus = trendingCache.getStatus();
    
    return NextResponse.json({
      success: true,
      cacheStatus,
      systemInfo: {
        serverTime: new Date().toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        uptime: process.uptime(),
        nodeVersion: process.version
      },
      apiHealth: {
        reddit: {
          endpoint: '/api/trending/reddit',
          lastSuccess: cacheStatus.reddit.valid ? 'Recent' : 'Unknown',
          status: cacheStatus.reddit.valid ? 'Healthy' : 'Degraded'
        }
      },
      recommendations: {
        shouldRefresh: cacheStatus.shouldRefresh,
        nextScheduledRefresh: getNextHourlyUpdate(),
        cacheExpiry: getCacheExpiryTimes(cacheStatus)
      }
    });
    
  } catch (error: any) {
    console.error('Status API error:', error.message);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

function getNextHourlyUpdate(): string {
  const now = new Date();
  const nextHour = new Date(now);
  nextHour.setHours(now.getHours() + 1, 0, 0, 0); // Next hour at minute 0
  return nextHour.toISOString();
}

function getCacheExpiryTimes(cacheStatus: any): {
  reddit: string | null;
} {
  const now = Date.now();
  
  const getExpiry = (valid: boolean, age: number) => {
    if (!valid) return null;
    const expiryTime = now + (60 - age) * 60 * 1000; // Remaining time until expiry
    return new Date(expiryTime).toISOString();
  };
  
  return {
    reddit: getExpiry(cacheStatus.reddit.valid, cacheStatus.reddit.age),
  };
}