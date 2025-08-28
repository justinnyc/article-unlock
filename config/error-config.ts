// Error handling configuration for different environments

import { ErrorHandlingConfig } from '@/types/error-types';

const baseConfig: ErrorHandlingConfig = {
  environment: (process.env.NODE_ENV as any) || 'development',
  logging: {
    enabled: true,
    level: 'error',
    batchSize: 10,
    flushInterval: 30000, // 30 seconds
  },
  retry: {
    maxAttempts: 3,
    backoffMultiplier: 2,
    initialDelay: 1000,
    maxDelay: 10000,
    retryableErrors: ['NETWORK_ERROR', 'TIMEOUT', 'SERVER_ERROR', 'HTTP_500', 'HTTP_502', 'HTTP_503', 'HTTP_504']
  },
  offline: {
    enabled: true,
    cacheStrategy: 'network-first',
    maxCacheAge: 24 * 60 * 60 * 1000, // 24 hours
  },
  userFeedback: {
    showToasts: true,
    showErrorDetails: false,
    autoHideSuccess: true,
    autoHideDelay: 4000,
  }
};

const developmentConfig: ErrorHandlingConfig = {
  ...baseConfig,
  logging: {
    ...baseConfig.logging,
    level: 'debug',
    enabled: true
  },
  userFeedback: {
    ...baseConfig.userFeedback,
    showErrorDetails: true,
  }
};

const stagingConfig: ErrorHandlingConfig = {
  ...baseConfig,
  environment: 'staging',
  logging: {
    ...baseConfig.logging,
    level: 'info',
    endpoint: process.env.NEXT_PUBLIC_ERROR_LOGGING_ENDPOINT,
    enabled: true
  },
  userFeedback: {
    ...baseConfig.userFeedback,
    showErrorDetails: true, // Show details in staging for testing
  }
};

const productionConfig: ErrorHandlingConfig = {
  ...baseConfig,
  environment: 'production',
  logging: {
    ...baseConfig.logging,
    level: 'warn',
    endpoint: process.env.NEXT_PUBLIC_ERROR_LOGGING_ENDPOINT,
    enabled: true
  },
  retry: {
    ...baseConfig.retry,
    maxAttempts: 5, // More retries in production
    maxDelay: 30000, // Longer max delay
  },
  userFeedback: {
    ...baseConfig.userFeedback,
    showErrorDetails: false, // Hide technical details from users
  }
};

/**
 * Get configuration based on current environment
 */
export function getErrorConfig(): ErrorHandlingConfig {
  const env = process.env.NODE_ENV;
  
  switch (env) {
    case 'development':
      return developmentConfig;
    case 'staging':
      return stagingConfig;
    case 'production':
      return productionConfig;
    default:
      return baseConfig;
  }
}

/**
 * Environment-specific error message configuration
 */
export const ERROR_MESSAGES = {
  // Network errors
  NETWORK_ERROR: {
    development: 'Network error occurred. Check console for details.',
    staging: 'Network connection failed. Please check your internet connection.',
    production: 'Connection problem. Please check your internet and try again.'
  },
  
  // API errors
  API_ERROR: {
    development: 'API request failed. Check network tab for details.',
    staging: 'Service request failed. Please try again.',
    production: 'Service temporarily unavailable. Please try again later.'
  },
  
  // Validation errors
  VALIDATION_ERROR: {
    development: 'Validation failed. Check form inputs.',
    staging: 'Please check your input and try again.',
    production: 'Please check your input and try again.'
  },
  
  // Authentication errors
  AUTH_ERROR: {
    development: 'Authentication failed. Check auth token.',
    staging: 'Authentication required. Please sign in.',
    production: 'Please sign in to continue.'
  },
  
  // Permission errors
  PERMISSION_ERROR: {
    development: 'Permission denied. Check user roles.',
    staging: 'You don\'t have permission to access this.',
    production: 'Access denied. You don\'t have permission for this action.'
  },
  
  // Resource errors
  RESOURCE_ERROR: {
    development: 'Resource not found. Check URL or endpoint.',
    staging: 'The requested item was not found.',
    production: 'Content not found. It may have been moved or deleted.'
  }
};

/**
 * Get environment-appropriate error message
 */
export function getErrorMessage(errorCode: string, fallback: string = 'An error occurred'): string {
  const env = process.env.NODE_ENV as keyof typeof ERROR_MESSAGES.NETWORK_ERROR;
  const messages = ERROR_MESSAGES[errorCode as keyof typeof ERROR_MESSAGES];
  
  if (messages && messages[env]) {
    return messages[env];
  }
  
  return fallback;
}

/**
 * Monitoring service configuration
 */
export const MONITORING_CONFIG = {
  sentry: {
    enabled: process.env.NODE_ENV === 'production',
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment: process.env.NODE_ENV,
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  },
  
  datadog: {
    enabled: process.env.NODE_ENV === 'production',
    clientToken: process.env.NEXT_PUBLIC_DATADOG_CLIENT_TOKEN,
    applicationId: process.env.NEXT_PUBLIC_DATADOG_APPLICATION_ID,
    site: 'datadoghq.com',
    service: 'article-unlocker',
    env: process.env.NODE_ENV,
  },
  
  customEndpoint: {
    enabled: !!process.env.NEXT_PUBLIC_ERROR_LOGGING_ENDPOINT,
    url: process.env.NEXT_PUBLIC_ERROR_LOGGING_ENDPOINT,
    apiKey: process.env.NEXT_PUBLIC_ERROR_LOGGING_API_KEY,
  }
};