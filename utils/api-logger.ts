// API request logging and monitoring utility

interface APILogEntry {
  timestamp: string;
  endpoint: string;
  method: string;
  status: 'success' | 'error' | 'timeout' | 'client-error';
  responseTime: number;
  error?: string;
  dataCount?: number;
  source: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  context?: Record<string, any>;
}

class APILogger {
  private static instance: APILogger;
  private logs: APILogEntry[] = [];
  private readonly MAX_LOGS = 1000; // Keep last 1000 log entries

  static getInstance(): APILogger {
    if (!APILogger.instance) {
      APILogger.instance = new APILogger();
    }
    return APILogger.instance;
  }

  log(entry: Omit<APILogEntry, 'timestamp'>): void {
    const logEntry: APILogEntry = {
      ...entry,
      timestamp: new Date().toISOString()
    };

    this.logs.push(logEntry);
    
    // Keep only the most recent logs
    if (this.logs.length > this.MAX_LOGS) {
      this.logs = this.logs.slice(-this.MAX_LOGS);
    }

    // Console logging for development
    if (entry.status === 'error') {
      console.error(`API Error [${entry.source}] ${entry.endpoint}:`, entry.error);
    } else {
      console.log(`API ${entry.status} [${entry.source}] ${entry.endpoint}: ${entry.responseTime}ms${entry.dataCount ? `, ${entry.dataCount} items` : ''}`);
    }
  }

  /**
   * Log client-side errors (React errors, unhandled promise rejections, etc.)
   */
  logClientError(error: any, context?: Record<string, any>): void {
    const logEntry: APILogEntry = {
      timestamp: new Date().toISOString(),
      endpoint: context?.component || context?.url || 'client',
      method: 'CLIENT_ERROR',
      status: 'client-error',
      responseTime: 0,
      error: error.message || String(error),
      source: 'client',
      severity: this.determineSeverity(error),
      context
    };

    this.log(logEntry);
  }

  /**
   * Determine error severity based on error characteristics
   */
  private determineSeverity(error: any): 'low' | 'medium' | 'high' | 'critical' {
    if (!error) return 'low';
    
    const message = (error.message || String(error)).toLowerCase();
    
    // Critical errors
    if (message.includes('security') || message.includes('unauthorized')) return 'critical';
    if (message.includes('corruption') || message.includes('fatal')) return 'critical';
    
    // High severity
    if (message.includes('failed to fetch') || message.includes('network')) return 'high';
    if (message.includes('server error') || message.includes('internal')) return 'high';
    
    // Low severity
    if (message.includes('validation') || message.includes('invalid input')) return 'low';
    if (message.includes('not found') || message.includes('missing')) return 'low';
    
    return 'medium';
  }

  getLogs(source?: string, limit?: number): APILogEntry[] {
    let filteredLogs = this.logs;
    
    if (source) {
      filteredLogs = this.logs.filter(log => log.source === source);
    }
    
    if (limit) {
      filteredLogs = filteredLogs.slice(-limit);
    }
    
    return filteredLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  getStats(timeWindow?: number): {
    totalRequests: number;
    successRate: number;
    avgResponseTime: number;
    errorCount: number;
    bySource: Record<string, {
      requests: number;
      successRate: number;
      avgResponseTime: number;
    }>;
  } {
    const cutoffTime = timeWindow ? Date.now() - timeWindow : 0;
    const relevantLogs = this.logs.filter(log => 
      new Date(log.timestamp).getTime() > cutoffTime
    );

    const totalRequests = relevantLogs.length;
    const successCount = relevantLogs.filter(log => log.status === 'success').length;
    const errorCount = relevantLogs.filter(log => log.status === 'error').length;
    const avgResponseTime = relevantLogs.reduce((sum, log) => sum + log.responseTime, 0) / totalRequests;

    // Stats by source
    const bySource: Record<string, any> = {};
    const sources = [...new Set(relevantLogs.map(log => log.source))];
    
    sources.forEach(source => {
      const sourceLogs = relevantLogs.filter(log => log.source === source);
      const sourceSuccesses = sourceLogs.filter(log => log.status === 'success').length;
      
      bySource[source] = {
        requests: sourceLogs.length,
        successRate: sourceLogs.length > 0 ? (sourceSuccesses / sourceLogs.length) * 100 : 0,
        avgResponseTime: sourceLogs.length > 0 ? 
          sourceLogs.reduce((sum, log) => sum + log.responseTime, 0) / sourceLogs.length : 0
      };
    });

    return {
      totalRequests,
      successRate: totalRequests > 0 ? (successCount / totalRequests) * 100 : 0,
      avgResponseTime: totalRequests > 0 ? avgResponseTime : 0,
      errorCount,
      bySource
    };
  }

  clearLogs(): void {
    this.logs = [];
    console.log('API logs cleared');
  }
}

export const apiLogger = APILogger.getInstance();