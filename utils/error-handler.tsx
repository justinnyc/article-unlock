// Centralized error handling utilities

import { toast } from 'sonner';
import { StandardError, ErrorCategory, ErrorSeverity, ErrorContext, APIErrorResponse, RetryOptions } from '@/types/error-types';
import { apiLogger } from './api-logger';

export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorQueue: StandardError[] = [];
  private readonly MAX_QUEUE_SIZE = 100;

  static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * Main error handling method - processes and logs errors with appropriate user feedback
   */
  handleError(
    error: Error | string | any,
    context?: ErrorContext,
    showToUser: boolean = true
  ): StandardError {
    const standardError = this.standardizeError(error, context);
    
    // Log the error
    this.logError(standardError);
    
    // Show user feedback if requested
    if (showToUser) {
      this.showUserFeedback(standardError);
    }
    
    // Queue for batch sending if needed
    this.queueError(standardError);
    
    return standardError;
  }

  /**
   * Convert various error types to standardized format
   */
  private standardizeError(error: any, context?: ErrorContext): StandardError {
    const id = this.generateErrorId();
    const timestamp = new Date().toISOString();
    
    // Handle different error types
    if (error instanceof Error) {
      return {
        id,
        message: this.getUserFriendlyMessage(error.message, this.categorizeError(error)),
        code: (error as any).code || 'UNKNOWN_ERROR',
        category: this.categorizeError(error),
        severity: this.determineSeverity(error),
        source: 'client',
        context,
        stack: error.stack,
        timestamp,
        retryable: this.isRetryable(error)
      };
    }
    
    // Handle API error responses
    if (typeof error === 'object' && error.response) {
      const status = error.response.status;
      const message = error.response.data?.error || error.message || 'API request failed';
      
      return {
        id,
        message: this.getUserFriendlyMessage(message, this.categorizeAPIError(status)),
        code: `HTTP_${status}`,
        category: this.categorizeAPIError(status),
        severity: this.determineSeverityFromStatus(status),
        source: 'external',
        context: {
          ...context,
          httpStatus: status,
          responseData: error.response.data
        },
        timestamp,
        retryable: this.isRetryableStatus(status)
      };
    }
    
    // Handle string errors
    if (typeof error === 'string') {
      return {
        id,
        message: error,
        category: 'unknown',
        severity: 'medium',
        source: 'client',
        context,
        timestamp,
        retryable: false
      };
    }
    
    // Fallback for unknown error types
    return {
      id,
      message: 'An unexpected error occurred',
      category: 'unknown',
      severity: 'medium',
      source: 'client',
      context,
      timestamp,
      retryable: false
    };
  }

  /**
   * Categorize errors based on their characteristics
   */
  private categorizeError(error: Error): ErrorCategory {
    const message = error.message.toLowerCase();
    const name = error.name.toLowerCase();
    
    if (name.includes('typeerror') && message.includes('fetch')) return 'network';
    if (name.includes('aborterror') || message.includes('timeout')) return 'network';
    if (message.includes('unauthorized') || message.includes('forbidden')) return 'authentication';
    if (message.includes('validation') || message.includes('invalid')) return 'validation';
    if (message.includes('not found') || message.includes('missing')) return 'resource';
    if (name.includes('referenceerror') || name.includes('syntaxerror')) return 'browser';
    
    return 'unknown';
  }

  /**
   * Categorize API errors based on HTTP status codes
   */
  private categorizeAPIError(status: number): ErrorCategory {
    if (status >= 400 && status < 500) {
      if (status === 401) return 'authentication';
      if (status === 403) return 'permission';
      if (status === 404) return 'resource';
      if (status === 422 || status === 400) return 'validation';
      if (status === 429) return 'api';
      return 'api';
    }
    
    if (status >= 500) return 'api';
    if (status === 0) return 'network';
    
    return 'unknown';
  }

  /**
   * Determine error severity
   */
  private determineSeverity(error: Error): ErrorSeverity {
    const message = error.message.toLowerCase();
    
    if (message.includes('critical') || message.includes('fatal')) return 'critical';
    if (message.includes('security') || message.includes('unauthorized')) return 'high';
    if (message.includes('validation') || message.includes('not found')) return 'low';
    
    return 'medium';
  }

  /**
   * Determine severity from HTTP status
   */
  private determineSeverityFromStatus(status: number): ErrorSeverity {
    if (status >= 500) return 'high';
    if (status === 429) return 'medium';
    if (status === 404 || status === 400) return 'low';
    if (status === 401 || status === 403) return 'high';
    
    return 'medium';
  }

  /**
   * Generate user-friendly error messages
   */
  private getUserFriendlyMessage(technicalMessage: string, category: ErrorCategory): string {
    const lowerMessage = technicalMessage.toLowerCase();
    
    // Network errors
    if (category === 'network') {
      if (lowerMessage.includes('timeout')) {
        return 'The request is taking longer than expected. Please check your internet connection and try again.';
      }
      if (lowerMessage.includes('fetch')) {
        return 'Unable to connect to our servers. Please check your internet connection and try again.';
      }
      return 'Network connection problem. Please check your internet and try again.';
    }
    
    // API errors
    if (category === 'api') {
      if (lowerMessage.includes('rate limit') || lowerMessage.includes('too many requests')) {
        return 'You\'re making requests too quickly. Please wait a moment and try again.';
      }
      if (lowerMessage.includes('server error') || lowerMessage.includes('internal')) {
        return 'Our servers are experiencing issues. Please try again in a few minutes.';
      }
      return 'Service temporarily unavailable. Please try again later.';
    }
    
    // Validation errors
    if (category === 'validation') {
      if (lowerMessage.includes('url')) {
        return 'Please enter a valid website URL (e.g., https://example.com/article).';
      }
      if (lowerMessage.includes('email')) {
        return 'Please enter a valid email address.';
      }
      return 'Please check your input and try again.';
    }
    
    // Authentication errors
    if (category === 'authentication') {
      return 'Authentication required. Please sign in and try again.';
    }
    
    // Permission errors
    if (category === 'permission') {
      return 'You don\'t have permission to access this resource.';
    }
    
    // Resource errors
    if (category === 'resource') {
      return 'The requested content was not found. It may have been moved or deleted.';
    }
    
    // Browser compatibility errors
    if (category === 'browser') {
      return 'Your browser may not support this feature. Please try updating your browser or using a different one.';
    }
    
    // If we can't categorize, return the original message if it's user-friendly
    if (technicalMessage.length < 100 && !lowerMessage.includes('undefined') && !lowerMessage.includes('null')) {
      return technicalMessage;
    }
    
    return 'Something went wrong. Please try again or contact support if the problem persists.';
  }

  /**
   * Show appropriate user feedback based on error severity and type
   */
  private showUserFeedback(error: StandardError): void {
    const message = error.message;
    const duration = error.severity === 'critical' ? 10000 : 
                    error.severity === 'high' ? 7000 : 4000;

    switch (error.severity) {
      case 'critical':
        toast.error(message, {
          duration,
          description: 'Please contact support if this problem persists.',
          action: {
            label: 'Report Issue',
            onClick: () => this.reportError(error)
          }
        });
        break;
        
      case 'high':
        toast.error(message, {
          duration,
          ...(error.retryable && {
            action: {
              label: 'Try Again',
              onClick: () => window.location.reload()
            }
          })
        });
        break;
        
      case 'medium':
        toast.warning(message, { duration });
        break;
        
      case 'low':
        toast.info(message, { duration: 3000 });
        break;
    }
  }

  /**
   * Determine if an error is retryable
   */
  private isRetryable(error: Error): boolean {
    const message = error.message.toLowerCase();
    const name = error.name.toLowerCase();
    
    // Network errors are usually retryable
    if (name.includes('typeerror') && message.includes('fetch')) return true;
    if (name.includes('aborterror')) return true;
    if (message.includes('timeout')) return true;
    if (message.includes('network')) return true;
    
    // Non-retryable errors
    if (message.includes('unauthorized')) return false;
    if (message.includes('forbidden')) return false;
    if (message.includes('not found')) return false;
    if (message.includes('validation')) return false;
    
    return false;
  }

  /**
   * Determine if HTTP status is retryable
   */
  private isRetryableStatus(status: number): boolean {
    // Server errors are retryable
    if (status >= 500) return true;
    // Rate limiting is retryable
    if (status === 429) return true;
    // Timeout is retryable
    if (status === 408) return true;
    
    // Client errors are generally not retryable
    if (status >= 400 && status < 500) return false;
    
    return false;
  }

  /**
   * Log error using the API logger
   */
  private logError(error: StandardError): void {
    apiLogger.log({
      endpoint: error.context?.url || 'unknown',
      method: 'ERROR',
      status: 'error',
      responseTime: 0,
      error: `[${error.category}] ${error.message}`,
      source: error.source
    });
    
    // In production, send to external monitoring service
    if (process.env.NODE_ENV === 'production' && error.severity === 'critical') {
      this.sendToMonitoring(error);
    }
  }

  /**
   * Queue errors for batch processing
   */
  private queueError(error: StandardError): void {
    this.errorQueue.push(error);
    
    // Prevent queue from growing too large
    if (this.errorQueue.length > this.MAX_QUEUE_SIZE) {
      this.errorQueue = this.errorQueue.slice(-this.MAX_QUEUE_SIZE);
    }
  }

  /**
   * Generate unique error ID
   */
  private generateErrorId(): string {
    return `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Report error to support team
   */
  private reportError(error: StandardError): void {
    // This would integrate with your support system
    console.log('Reporting error to support:', error);
    toast.info('Error report sent. Our team will investigate.');
  }

  /**
   * Send critical errors to external monitoring service
   */
  private sendToMonitoring(error: StandardError): void {
    // Integration with services like Sentry, DataDog, etc.
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'exception', {
        description: error.message,
        fatal: error.severity === 'critical',
        custom_map: {
          error_id: error.id,
          error_category: error.category,
          error_source: error.source
        }
      });
    }
  }

  /**
   * Retry mechanism with exponential backoff
   */
  async retry<T>(
    operation: () => Promise<T>,
    options: Partial<RetryOptions> = {}
  ): Promise<T> {
    const config: RetryOptions = {
      maxAttempts: 3,
      backoffMultiplier: 2,
      initialDelay: 1000,
      maxDelay: 10000,
      retryableErrors: ['NETWORK_ERROR', 'TIMEOUT', 'SERVER_ERROR'],
      ...options
    };

    let lastError: any;
    
    for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error: any) {
        lastError = error;
        
        // Don't retry if it's the last attempt or error is not retryable
        if (attempt === config.maxAttempts || !this.shouldRetryError(error, config)) {
          throw this.handleError(error, { action: 'retry_failed', attempt });
        }
        
        // Calculate delay with exponential backoff
        const delay = Math.min(
          config.initialDelay * Math.pow(config.backoffMultiplier, attempt - 1),
          config.maxDelay
        );
        
        console.log(`Retry attempt ${attempt}/${config.maxAttempts} failed, retrying in ${delay}ms:`, error.message);
        
        // Wait before retrying
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    throw lastError;
  }

  /**
   * Determine if error should be retried
   */
  private shouldRetryError(error: any, config: RetryOptions): boolean {
    if (error.name === 'AbortError') return false;
    if (error.code && config.retryableErrors?.includes(error.code)) return true;
    
    // Check for retryable HTTP status codes
    if (error.response?.status) {
      const status = error.response.status;
      return status >= 500 || status === 429 || status === 408;
    }
    
    return this.isRetryable(error);
  }

  /**
   * Get error statistics
   */
  getErrorStats(): {
    totalErrors: number;
    errorsByCategory: Record<ErrorCategory, number>;
    errorsBySeverity: Record<ErrorSeverity, number>;
    recentErrors: StandardError[];
  } {
    const recentErrors = this.errorQueue.slice(-10);
    
    const errorsByCategory = this.errorQueue.reduce((acc, error) => {
      acc[error.category] = (acc[error.category] || 0) + 1;
      return acc;
    }, {} as Record<ErrorCategory, number>);
    
    const errorsBySeverity = this.errorQueue.reduce((acc, error) => {
      acc[error.severity] = (acc[error.severity] || 0) + 1;
      return acc;
    }, {} as Record<ErrorSeverity, number>);
    
    return {
      totalErrors: this.errorQueue.length,
      errorsByCategory,
      errorsBySeverity,
      recentErrors
    };
  }

  /**
   * Clear error queue
   */
  clearErrors(): void {
    this.errorQueue = [];
  }
}

export const errorHandler = ErrorHandler.getInstance();

/**
 * Utility function for handling async operations with error handling
 */
export async function safeAsync<T>(
  operation: () => Promise<T>,
  fallback?: T,
  context?: ErrorContext
): Promise<T | undefined> {
  try {
    return await operation();
  } catch (error) {
    errorHandler.handleError(error, context);
    return fallback;
  }
}

/**
 * Utility function for handling promises that might reject
 */
export function safePromise<T>(
  promise: Promise<T>,
  fallback?: T,
  context?: ErrorContext
): Promise<T | undefined> {
  return promise.catch(error => {
    errorHandler.handleError(error, context);
    return fallback;
  });
}

/**
 * HOC for wrapping components with error handling
 */
export function withErrorHandling<P extends object>(
  Component: React.ComponentType<P>,
  fallback?: React.ComponentType<any>
): React.FC<P> {
  const ErrorHandledComponent: React.FC<P> = (props: P) => {
    try {
      return <Component {...props} />;
    } catch (error) {
      errorHandler.handleError(error, { component: Component.name });
      
      if (fallback) {
        const Fallback = fallback;
        return <Fallback />;
      }
      
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700">Unable to load this component. Please refresh the page.</p>
        </div>
      );
    }
  };
  
  return ErrorHandledComponent;
}