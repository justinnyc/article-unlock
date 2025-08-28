// Unit tests for error handling utilities

import { errorHandler } from '@/utils/error-handler';
import { ErrorCategory, ErrorSeverity } from '@/types/error-types';

// Mock dependencies
jest.mock('sonner', () => ({
  toast: {
    error: jest.fn(),
    warning: jest.fn(),
    info: jest.fn(),
    success: jest.fn(),
  },
}));

jest.mock('@/utils/api-logger', () => ({
  apiLogger: {
    log: jest.fn(),
  },
}));

describe('ErrorHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    errorHandler.clearErrors();
  });

  describe('Error Standardization', () => {
    it('should standardize JavaScript Error objects correctly', () => {
      const jsError = new Error('Test error message');
      jsError.name = 'TypeError';
      
      const standardError = errorHandler.handleError(jsError, { component: 'TestComponent' }, false);
      
      expect(standardError.message).toBeDefined();
      expect(standardError.category).toBeDefined();
      expect(standardError.severity).toBeDefined();
      expect(standardError.source).toBe('client');
      expect(standardError.context?.component).toBe('TestComponent');
    });

    it('should handle API error responses correctly', () => {
      const apiError = {
        response: {
          status: 404,
          data: {
            error: 'Resource not found'
          }
        },
        message: 'Request failed'
      };
      
      const standardError = errorHandler.handleError(apiError, undefined, false);
      
      expect(standardError.code).toBe('HTTP_404');
      expect(standardError.category).toBe('resource');
      expect(standardError.severity).toBe('low');
      expect(standardError.source).toBe('external');
    });

    it('should handle string errors', () => {
      const standardError = errorHandler.handleError('Simple error message', undefined, false);
      
      expect(standardError.message).toBe('Simple error message');
      expect(standardError.category).toBe('unknown');
      expect(standardError.source).toBe('client');
    });
  });

  describe('Error Categorization', () => {
    it('should categorize network errors correctly', () => {
      const networkError = new Error('Failed to fetch');
      networkError.name = 'TypeError';
      
      const standardError = errorHandler.handleError(networkError, undefined, false);
      
      expect(standardError.category).toBe('network');
    });

    it('should categorize validation errors correctly', () => {
      const validationError = new Error('Invalid email format');
      
      const standardError = errorHandler.handleError(validationError, undefined, false);
      
      expect(standardError.category).toBe('validation');
    });

    it('should categorize authentication errors correctly', () => {
      const authError = new Error('Unauthorized access');
      
      const standardError = errorHandler.handleError(authError, undefined, false);
      
      expect(standardError.category).toBe('authentication');
    });
  });

  describe('Severity Assessment', () => {
    it('should assign correct severity levels', () => {
      const criticalError = new Error('Critical security breach');
      const mediumError = new Error('Service temporarily unavailable');
      const lowError = new Error('Validation failed for email field');
      
      expect(errorHandler.handleError(criticalError, undefined, false).severity).toBe('critical');
      expect(errorHandler.handleError(mediumError, undefined, false).severity).toBe('medium');
      expect(errorHandler.handleError(lowError, undefined, false).severity).toBe('low');
    });
  });

  describe('User-Friendly Messages', () => {
    it('should generate user-friendly messages for network errors', () => {
      const networkError = new Error('Failed to fetch');
      networkError.name = 'TypeError';
      
      const standardError = errorHandler.handleError(networkError, undefined, false);
      
      expect(standardError.message).toContain('internet connection');
      expect(standardError.message).not.toContain('fetch');
    });

    it('should generate appropriate messages for validation errors', () => {
      const validationError = new Error('Invalid URL format');
      
      const standardError = errorHandler.handleError(validationError, undefined, false);
      
      expect(standardError.message).toContain('valid website URL');
    });
  });

  describe('Retry Logic', () => {
    it('should identify retryable errors correctly', () => {
      const retryableError = new Error('Network timeout');
      const nonRetryableError = new Error('Unauthorized');
      
      const retryable = errorHandler.handleError(retryableError, undefined, false);
      const nonRetryable = errorHandler.handleError(nonRetryableError, undefined, false);
      
      expect(retryable.retryable).toBe(true);
      expect(nonRetryable.retryable).toBe(false);
    });

    it('should perform retry with exponential backoff', async () => {
      let attemptCount = 0;
      const mockOperation = jest.fn().mockImplementation(async () => {
        attemptCount++;
        if (attemptCount < 3) {
          throw new Error('Temporary failure');
        }
        return 'Success';
      });

      const result = await errorHandler.retry(mockOperation, {
        maxAttempts: 3,
        initialDelay: 10, // Reduced for testing
        backoffMultiplier: 2
      });

      expect(result).toBe('Success');
      expect(attemptCount).toBe(3);
      expect(mockOperation).toHaveBeenCalledTimes(3);
    });
  });

  describe('Error Statistics', () => {
    it('should track error statistics correctly', () => {
      // Generate some test errors
      errorHandler.handleError(new Error('Network error'), undefined, false);
      errorHandler.handleError(new Error('Validation failed'), undefined, false);
      errorHandler.handleError(new Error('Critical failure'), undefined, false);
      
      const stats = errorHandler.getErrorStats();
      
      expect(stats.totalErrors).toBe(3);
      expect(stats.errorsByCategory).toBeDefined();
      expect(stats.errorsBySeverity).toBeDefined();
      expect(stats.recentErrors).toHaveLength(3);
    });
  });
});

describe('Validation Schemas', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('URL Schema', () => {
    it('should validate correct URLs', () => {
      const { urlSchema } = require('@/utils/validation-schemas');
      
      const validUrls = [
        'https://example.com',
        'http://test.org/article',
        'https://news.site.com/path/to/article?param=value'
      ];
      
      validUrls.forEach(url => {
        const result = urlSchema.safeParse({ url });
        expect(result.success).toBe(true);
      });
    });

    it('should reject invalid URLs', () => {
      const { urlSchema } = require('@/utils/validation-schemas');
      
      const invalidUrls = [
        '',
        'not-a-url',
        'ftp://example.com',
        'https://localhost/test',
        'javascript:alert(1)'
      ];
      
      invalidUrls.forEach(url => {
        const result = urlSchema.safeParse({ url });
        expect(result.success).toBe(false);
      });
    });
  });

  describe('Email Schema', () => {
    it('should validate correct email addresses', () => {
      const { emailSchema } = require('@/utils/validation-schemas');
      
      const validEmails = [
        'test@example.com',
        'user.name+tag@domain.co.uk',
        'simple@domain.org'
      ];
      
      validEmails.forEach(email => {
        const result = emailSchema.safeParse({ email });
        expect(result.success).toBe(true);
      });
    });

    it('should reject invalid email addresses', () => {
      const { emailSchema } = require('@/utils/validation-schemas');
      
      const invalidEmails = [
        '',
        'not-an-email',
        '@domain.com',
        'user@',
        'spaces in@email.com'
      ];
      
      invalidEmails.forEach(email => {
        const result = emailSchema.safeParse({ email });
        expect(result.success).toBe(false);
      });
    });
  });
});

describe('Network Detection', () => {
  // Mock navigator.onLine
  Object.defineProperty(navigator, 'onLine', {
    writable: true,
    value: true,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    navigator.onLine = true;
  });

  it('should detect online status correctly', async () => {
    const { networkDetector } = require('@/utils/network-detector');
    
    const status = networkDetector.getStatus();
    expect(status.isOnline).toBe(true);
  });

  it('should handle offline transitions', () => {
    const { networkDetector } = require('@/utils/network-detector');
    
    let statusCallback: ((isOnline: boolean) => void) | null = null;
    const mockSubscribe = jest.fn((callback) => {
      statusCallback = callback;
      return () => {}; // Unsubscribe function
    });

    networkDetector.subscribe = mockSubscribe;
    
    // Simulate going offline
    navigator.onLine = false;
    if (statusCallback) statusCallback(false);
    
    const status = networkDetector.getStatus();
    expect(mockSubscribe).toHaveBeenCalled();
  });
});

describe('Offline Manager', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it('should queue actions when offline', () => {
    const { offlineManager } = require('@/utils/offline-manager');
    
    offlineManager.queueAction('test_action', { data: 'test' });
    
    const state = offlineManager.getState();
    expect(state.queuedActions).toHaveLength(1);
    expect(state.queuedActions[0].action).toBe('test_action');
  });

  it('should persist queue to localStorage', () => {
    const { offlineManager } = require('@/utils/offline-manager');
    
    offlineManager.queueAction('persist_test', { data: 'persist' });
    
    // Check if localStorage contains the queued action
    const stored = localStorage.getItem('offline_queue');
    expect(stored).toBeTruthy();
    
    const parsed = JSON.parse(stored || '[]');
    expect(parsed).toHaveLength(1);
    expect(parsed[0].action).toBe('persist_test');
  });

  it('should limit queue size to prevent memory issues', () => {
    const { offlineManager } = require('@/utils/offline-manager');
    
    // Add more than the max queue size
    for (let i = 0; i < 55; i++) {
      offlineManager.queueAction(`action_${i}`, { index: i });
    }
    
    const state = offlineManager.getState();
    expect(state.queuedActions.length).toBeLessThanOrEqual(50);
  });
});