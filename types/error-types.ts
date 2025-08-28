// Error handling type definitions and interfaces

export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';
export type ErrorCategory = 'network' | 'api' | 'validation' | 'authentication' | 'permission' | 'resource' | 'browser' | 'unknown';
export type ErrorSource = 'client' | 'server' | 'external';

export interface ErrorContext {
  userId?: string;
  sessionId?: string;
  userAgent?: string;
  url?: string;
  timestamp?: string;
  component?: string;
  action?: string;
  metadata?: Record<string, any>;
}

export interface StandardError {
  id: string;
  message: string;
  code?: string;
  category: ErrorCategory;
  severity: ErrorSeverity;
  source: ErrorSource;
  context?: ErrorContext;
  stack?: string;
  timestamp: string;
  resolved?: boolean;
  retryable?: boolean;
}

export interface APIErrorResponse {
  success: false;
  error: string;
  errorCode?: string;
  details?: Array<{
    field?: string;
    message: string;
    code?: string;
  }>;
  severity?: ErrorSeverity;
  retryAfter?: number;
  helpUrl?: string;
}

export interface OfflineState {
  isOnline: boolean;
  lastOnline?: Date;
  queuedActions: Array<{
    id: string;
    action: string;
    data: any;
    timestamp: Date;
  }>;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
  errorId?: string;
  retryCount: number;
}

export interface RetryOptions {
  maxAttempts: number;
  backoffMultiplier: number;
  initialDelay: number;
  maxDelay: number;
  retryableErrors?: string[];
}

export interface ErrorHandlingConfig {
  environment: 'development' | 'staging' | 'production';
  logging: {
    enabled: boolean;
    level: 'debug' | 'info' | 'warn' | 'error';
    endpoint?: string;
    batchSize?: number;
    flushInterval?: number;
  };
  retry: RetryOptions;
  offline: {
    enabled: boolean;
    cacheStrategy: 'cache-first' | 'network-first' | 'stale-while-revalidate';
    maxCacheAge: number;
  };
  userFeedback: {
    showToasts: boolean;
    showErrorDetails: boolean;
    autoHideSuccess: boolean;
    autoHideDelay: number;
  };
}