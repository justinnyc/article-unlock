import { NextRequest, NextResponse } from 'next/server';
import { trendingCache } from '@/lib/trending-cache';
import { trendingScheduler } from '@/lib/trending-scheduler';
import { apiLogger } from '@/utils/api-logger';

// Admin API for managing trending articles system
// In production, this should be protected with authentication

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get('action');

    switch (action) {
      case 'status':
        return NextResponse.json({
          success: true,
          cache: trendingCache.getStatus(),
          scheduler: trendingScheduler.getStatus(),
          apiStats: apiLogger.getStats(24 * 60 * 60 * 1000), // Last 24 hours
          timestamp: new Date().toISOString()
        });

      case 'logs':
        const source = url.searchParams.get('source');
        const limit = parseInt(url.searchParams.get('limit') || '50');
        
        return NextResponse.json({
          success: true,
          logs: apiLogger.getLogs(source || undefined, limit),
          timestamp: new Date().toISOString()
        });

      default:
        return NextResponse.json({
          success: true,
          availableActions: ['status', 'logs'],
          cache: trendingCache.getStatus(),
          scheduler: trendingScheduler.getStatus(),
          timestamp: new Date().toISOString()
        });
    }
  } catch (error: any) {
    console.error('Admin API error:', error.message);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action = body.action;

    switch (action) {
      case 'refresh':
        await trendingScheduler.refreshTrendingData();
        return NextResponse.json({
          success: true,
          message: 'Trending data refreshed successfully',
          timestamp: new Date().toISOString()
        });

      case 'clear-cache':
        trendingCache.clearCache();
        return NextResponse.json({
          success: true,
          message: 'Cache cleared successfully',
          timestamp: new Date().toISOString()
        });

      case 'clear-logs':
        apiLogger.clearLogs();
        return NextResponse.json({
          success: true,
          message: 'API logs cleared successfully',
          timestamp: new Date().toISOString()
        });

      case 'start-scheduler':
        trendingScheduler.start();
        return NextResponse.json({
          success: true,
          message: 'Trending scheduler started',
          timestamp: new Date().toISOString()
        });

      case 'stop-scheduler':
        trendingScheduler.stop();
        return NextResponse.json({
          success: true,
          message: 'Trending scheduler stopped',
          timestamp: new Date().toISOString()
        });

      default:
        return NextResponse.json({
          success: false,
          error: 'Invalid action',
          availableActions: ['refresh', 'clear-cache', 'clear-logs', 'start-scheduler', 'stop-scheduler']
        }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Admin API POST error:', error.message);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}