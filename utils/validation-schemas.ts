// Centralized validation schemas with user-friendly error messages

import { z } from 'zod';

/**
 * URL validation schema with detailed error messages
 */
export const urlSchema = z.object({
  url: z.string()
    .min(1, 'URL is required')
    .url('Please enter a valid URL (e.g., https://example.com)')
    .refine(
      (url) => {
        try {
          const parsed = new URL(url);
          return ['http:', 'https:'].includes(parsed.protocol);
        } catch {
          return false;
        }
      },
      'URL must use HTTP or HTTPS protocol'
    )
    .refine(
      (url) => {
        try {
          const parsed = new URL(url);
          const blockedDomains = ['localhost', '127.0.0.1', 'example.com'];
          return !blockedDomains.some(domain => parsed.hostname.includes(domain));
        } catch {
          return false;
        }
      },
      'This domain is not supported'
    )
});

/**
 * Email validation schema
 */
export const emailSchema = z.object({
  email: z.string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address')
    .max(254, 'Email address is too long')
});

/**
 * Contact form validation schema
 */
export const contactFormSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  
  email: z.string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
  
  subject: z.string()
    .min(1, 'Subject is required')
    .max(200, 'Subject must be less than 200 characters'),
  
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters')
});

/**
 * API request validation schemas
 */
export const extractRequestSchema = z.object({
  url: urlSchema.shape.url,
  options: z.object({
    timeout: z.number().min(1000).max(30000).optional(),
    retries: z.number().min(0).max(5).optional(),
    extractionMethod: z.enum(['auto', 'archive', 'direct', 'removepaywall']).optional()
  }).optional()
});

export const unlockRequestSchema = z.object({
  url: urlSchema.shape.url,
  preferredService: z.string().optional()
});

/**
 * Error reporting schema
 */
export const errorReportSchema = z.object({
  url: z.string().url('Invalid URL'),
  error: z.string().min(1, 'Error description is required'),
  userEmail: z.string().email('Invalid email address').optional(),
  errorStack: z.string().optional(),
  attemptedServices: z.array(z.string()).optional(),
  responseTime: z.number().optional(),
  domain: z.string().min(1, 'Domain is required'),
  userAgent: z.string().optional()
});

/**
 * Validation helper functions
 */
export function validateWithFriendlyErrors<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Array<{ field?: string; message: string }> } {
  const result = schema.safeParse(data);
  
  if (result.success) {
    return { success: true, data: result.data };
  }
  
  const errors = result.error.errors.map(err => ({
    field: err.path.join('.') || undefined,
    message: err.message
  }));
  
  return { success: false, errors };
}

/**
 * Create user-friendly validation error response
 */
export function createValidationErrorResponse(errors: Array<{ field?: string; message: string }>) {
  const primaryError = errors[0];
  
  return {
    success: false,
    error: primaryError?.message || 'Validation failed',
    errorCode: 'VALIDATION_FAILED',
    details: errors,
    severity: 'low' as const
  };
}

/**
 * Sanitize and validate URL
 */
export function sanitizeUrl(url: string): string {
  try {
    // Add protocol if missing
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    const parsed = new URL(url);
    
    // Security checks
    const blockedDomains = ['localhost', '127.0.0.1', '0.0.0.0', 'internal'];
    if (blockedDomains.some(domain => parsed.hostname.includes(domain))) {
      throw new Error('This domain is not allowed');
    }
    
    // Only allow http and https
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error('Only HTTP and HTTPS URLs are supported');
    }
    
    return parsed.toString();
  } catch (error: any) {
    throw new Error(`Invalid URL: ${error.message}`);
  }
}