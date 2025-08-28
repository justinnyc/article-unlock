'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';
import { errorHandler } from '@/utils/error-handler';
import { ErrorBoundaryState, ErrorContext } from '@/types/error-types';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

/**
 * Global Error Boundary Component
 * Catches JavaScript errors anywhere in the child component tree and displays a fallback UI
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private errorId: string | null = null;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      retryCount: 0
    };
  }

  /**
   * Static method called when an error is thrown during rendering
   */
  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
      retryCount: 0
    };
  }

  /**
   * Called when an error is caught by the boundary
   */
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Create error context
    const context: ErrorContext = {
      component: 'ErrorBoundary',
      action: 'component_crash',
      url: typeof window !== 'undefined' ? window.location.href : undefined,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      metadata: {
        componentStack: errorInfo.componentStack,
        errorBoundary: true,
        retryCount: this.state.retryCount
      }
    };

    // Handle the error through our centralized system
    const standardError = errorHandler.handleError(error, context, false);
    this.errorId = standardError.id;

    // Update state with error details
    this.setState({
      error,
      errorInfo,
      errorId: standardError.id
    });

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Log to console for development
    if (process.env.NODE_ENV === 'development') {
      console.group('🚨 Error Boundary Caught Error');
      console.error('Error:', error);
      console.error('Error Info:', errorInfo);
      console.error('Error ID:', standardError.id);
      console.groupEnd();
    }
  }

  /**
   * Reset error boundary state and retry
   */
  private handleRetry = () => {
    this.setState(prevState => ({
      hasError: false,
      error: undefined,
      errorInfo: undefined,
      errorId: undefined,
      retryCount: prevState.retryCount + 1
    }));
  };

  /**
   * Navigate to home page
   */
  private handleGoHome = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  /**
   * Report error to support team
   */
  private handleReportError = () => {
    if (this.errorId) {
      // This would integrate with your support system
      navigator.clipboard.writeText(this.errorId).then(() => {
        alert(`Error ID ${this.errorId} copied to clipboard. Please include this when contacting support.`);
      });
    }
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI provided by parent
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <Card className="max-w-lg w-full p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Something went wrong
            </h1>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              We've encountered an unexpected error. Our team has been notified and is working to fix this issue.
            </p>

            {/* Error details for development */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mb-6 text-left">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 mb-2">
                  Error Details (Development Only)
                </summary>
                <div className="bg-gray-100 p-3 rounded text-xs font-mono text-gray-800 overflow-auto max-h-32">
                  <div className="mb-2">
                    <strong>Error:</strong> {this.state.error.message}
                  </div>
                  <div className="mb-2">
                    <strong>Stack:</strong> {this.state.error.stack}
                  </div>
                  {this.errorId && (
                    <div>
                      <strong>Error ID:</strong> {this.errorId}
                    </div>
                  )}
                </div>
              </details>
            )}

            <div className="space-y-3">
              <Button
                onClick={this.handleRetry}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                disabled={this.state.retryCount >= 3}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                {this.state.retryCount >= 3 ? 'Max Retries Reached' : 'Try Again'}
              </Button>
              
              <Button
                onClick={this.handleGoHome}
                variant="outline"
                className="w-full"
              >
                <Home className="w-4 h-4 mr-2" />
                Go to Homepage
              </Button>
              
              {this.errorId && (
                <Button
                  onClick={this.handleReportError}
                  variant="ghost"
                  size="sm"
                  className="w-full text-gray-500"
                >
                  <Bug className="w-4 h-4 mr-2" />
                  Copy Error ID for Support
                </Button>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-6">
              Error ID: {this.errorId || 'Unknown'}
            </p>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Hook for handling errors in functional components
 */
export function useErrorHandler() {
  return {
    handleError: (error: any, context?: ErrorContext) => {
      return errorHandler.handleError(error, context);
    },
    safeAsync: async <T>(operation: () => Promise<T>, fallback?: T) => {
      try {
        return await operation();
      } catch (error) {
        errorHandler.handleError(error, { component: 'useErrorHandler' });
        return fallback;
      }
    }
  };
}