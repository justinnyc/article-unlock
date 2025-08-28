// Enhanced API client with error handling, retries, and offline support

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { errorHandler } from './error-handler';
import { offlineManager } from './offline-manager';
import { APIErrorResponse, ErrorContext } from '@/types/error-types';
import { toast } from 'sonner';

export interface APIClientConfig {
  baseURL?: string;
  timeout?: number;
  retryAttempts?: number;
  retryDelay?: number;
  enableOfflineQueue?: boolean;
}

export class APIClient {
  private client: AxiosInstance;
  private config: APIClientConfig;

  constructor(config: APIClientConfig = {}) {
    this.config = {
      timeout: 15000,
      retryAttempts: 3,
      retryDelay: 1000,
      enableOfflineQueue: true,
      ...config
    };

    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add request timestamp for monitoring
        config.metadata = { startTime: Date.now() };
        
        // Add correlation ID for tracking
        config.headers['X-Request-ID'] = this.generateRequestId();
        
        return config;
      },
      (error) => {
        return Promise.reject(this.handleRequestError(error));
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        // Log successful request
        const responseTime = Date.now() - (response.config.metadata?.startTime || 0);
        this.logAPICall(response.config, response, responseTime);
        
        return response;
      },
      async (error) => {
        return Promise.reject(await this.handleResponseError(error));
      }
    );
  }

  /**
   * Handle request errors
   */
  private handleRequestError(error: any): any {
    const context: ErrorContext = {
      action: 'api_request_setup',
      component: 'APIClient',
      metadata: { requestConfig: error.config }
    };

    errorHandler.handleError(error, context, false);
    return error;
  }

  /**
   * Handle response errors with retry logic
   */
  private async handleResponseError(error: any): Promise<any> {
    const config = error.config;
    const responseTime = Date.now() - (config?.metadata?.startTime || 0);
    
    // Log the error
    this.logAPICall(config, null, responseTime, error);

    // Don't retry if we've already retried too many times
    if (config && config.retryCount >= (this.config.retryAttempts || 3)) {
      return this.createStandardError(error);
    }

    // Don't retry certain types of errors
    if (!this.shouldRetry(error)) {
      return this.createStandardError(error);
    }

    // Increment retry count
    config.retryCount = (config.retryCount || 0) + 1;

    // Calculate delay with exponential backoff
    const delay = this.config.retryDelay! * Math.pow(2, config.retryCount - 1);

    console.log(`API retry attempt ${config.retryCount}/${this.config.retryAttempts} in ${delay}ms`);

    // Wait before retrying
    await new Promise(resolve => setTimeout(resolve, delay));

    // Retry the request
    return this.client(config);
  }

  /**
   * Determine if request should be retried
   */
  private shouldRetry(error: any): boolean {
    // Don't retry if we're offline and it's not in the offline queue
    if (!offlineManager.isOnline() && !this.config.enableOfflineQueue) {
      return false;
    }

    // Retry network errors
    if (error.code === 'NETWORK_ERROR' || error.code === 'ECONNABORTED') {
      return true;
    }

    // Retry server errors
    if (error.response?.status >= 500) {
      return true;
    }

    // Retry rate limiting
    if (error.response?.status === 429) {
      return true;
    }

    // Retry timeout errors
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      return true;
    }

    return false;
  }

  /**
   * Create standardized error response
   */
  private createStandardError(error: any): APIErrorResponse {
    const status = error.response?.status || 0;
    const data = error.response?.data;

    // Use server-provided error message if available
    if (data?.error) {
      return {
        success: false,
        error: data.error,
        errorCode: data.errorCode || `HTTP_${status}`,
        details: data.details,
        severity: data.severity || this.getSeverityFromStatus(status)
      };
    }

    // Generate user-friendly error message
    const errorMessage = this.getErrorMessage(error);
    
    return {
      success: false,
      error: errorMessage,
      errorCode: this.getErrorCode(error),
      severity: this.getSeverityFromStatus(status),
      retryAfter: this.getRetryAfter(error)
    };
  }

  /**
   * Generate user-friendly error messages
   */
  private getErrorMessage(error: any): string {
    const status = error.response?.status;
    
    if (status === 400) return 'Invalid request. Please check your input and try again.';
    if (status === 401) return 'Authentication required. Please sign in.';
    if (status === 403) return 'You don\'t have permission to access this resource.';
    if (status === 404) return 'The requested resource was not found.';
    if (status === 429) return 'Too many requests. Please wait a moment and try again.';
    if (status >= 500) return 'Server error. Please try again later.';
    
    if (error.code === 'NETWORK_ERROR' || error.message?.includes('fetch')) {
      return 'Network connection problem. Please check your internet connection.';
    }
    
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      return 'Request timed out. Please try again.';
    }
    
    return 'An unexpected error occurred. Please try again.';
  }

  /**
   * Get error code from error object
   */
  private getErrorCode(error: any): string {
    if (error.response?.data?.errorCode) return error.response.data.errorCode;
    if (error.response?.status) return `HTTP_${error.response.status}`;
    if (error.code) return error.code;
    return 'UNKNOWN_ERROR';
  }

  /**
   * Get severity from HTTP status
   */
  private getSeverityFromStatus(status: number): 'low' | 'medium' | 'high' | 'critical' {
    if (status >= 500) return 'high';
    if (status === 429) return 'medium';
    if (status === 404 || status === 400) return 'low';
    if (status === 401 || status === 403) return 'high';
    return 'medium';
  }

  /**
   * Get retry-after value from error
   */
  private getRetryAfter(error: any): number | undefined {
    const retryAfter = error.response?.headers['retry-after'];
    if (retryAfter) {
      return parseInt(retryAfter, 10) * 1000; // Convert to milliseconds
    }
    return undefined;
  }

  /**
   * Log API calls for monitoring
   */
  private logAPICall(
    config: any,
    response: AxiosResponse | null,
    responseTime: number,
    error?: any
  ): void {
    const endpoint = config?.url || 'unknown';
    const method = config?.method?.toUpperCase() || 'GET';
    
    if (error) {
      errorHandler.handleError(error, {
        endpoint,
        action: 'api_call',
        metadata: {
          method,
          responseTime,
          status: error.response?.status
        }
      }, false);
    }
  }

  /**
   * Generate unique request ID
   */
  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Make GET request with error handling
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.get<T>(url, config);
      return response.data;
    } catch (error) {
      throw await this.handleAPIError(error, 'GET', url);
    }
  }

  /**
   * Make POST request with error handling
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      // If offline and queuing is enabled, queue the action
      if (!offlineManager.isOnline() && this.config.enableOfflineQueue) {
        offlineManager.queueAction('api_post', { url, data, config });
        throw new Error('OFFLINE_QUEUED');
      }

      const response = await this.client.post<T>(url, data, config);
      return response.data;
    } catch (error: any) {
      if (error.message === 'OFFLINE_QUEUED') {
        toast.info('Action saved for when you\'re back online');
        throw error;
      }
      throw await this.handleAPIError(error, 'POST', url);
    }
  }

  /**
   * Make PUT request with error handling
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.put<T>(url, data, config);
      return response.data;
    } catch (error) {
      throw await this.handleAPIError(error, 'PUT', url);
    }
  }

  /**
   * Make DELETE request with error handling
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.delete<T>(url, config);
      return response.data;
    } catch (error) {
      throw await this.handleAPIError(error, 'DELETE', url);
    }
  }

  /**
   * Handle API errors and convert to standard format
   */
  private async handleAPIError(error: any, method: string, url: string): Promise<APIErrorResponse> {
    const context: ErrorContext = {
      endpoint: url,
      action: 'api_call',
      metadata: { method }
    };

    const standardError = errorHandler.handleError(error, context, false);
    
    // Convert to API error response format
    return {
      success: false,
      error: standardError.message,
      errorCode: standardError.code,
      severity: standardError.severity
    };
  }
}

// Export singleton instance
export const apiClient = new APIClient({
  timeout: 15000,
  retryAttempts: 3,
  retryDelay: 1000,
  enableOfflineQueue: true
});

// Convenience functions for common operations
export const api = {
  get: <T = any>(url: string, config?: AxiosRequestConfig) => apiClient.get<T>(url, config),
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.post<T>(url, data, config),
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.put<T>(url, data, config),
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => apiClient.delete<T>(url, config),
};