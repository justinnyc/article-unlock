# Error Handling Implementation Examples

## Real-World Error Scenarios and Solutions

This document provides concrete examples of how the error handling strategy addresses common error scenarios in the Article Unlocker application.

## 1. Network Connectivity Failures

### Scenario: User loses internet connection while extracting an article

**Before Error Handling:**
- Request hangs indefinitely
- User doesn't know what's happening
- No way to recover

**With Error Handling:**
```typescript
// In components/hero-section.tsx
try {
  const response = await api.post('/api/extract-master', { url: sanitizedUrl });
  // Handle success
} catch (error) {
  // Automatically detected as network error
  // User sees: "Network connection problem. Please check your internet and try again."
  // Retry button is shown
  // Action is queued for when they're back online
}
```

**User Experience:**
1. Clear message about connection issue
2. Retry button becomes available
3. Action is automatically queued for when online
4. User gets notification when back online and action completes

### Scenario: Slow or unstable network connection

**Implementation:**
```typescript
// API client with timeout and retry
const apiClient = new APIClient({
  timeout: 15000,           // 15 second timeout
  retryAttempts: 3,         // Try 3 times
  retryDelay: 1000         // Start with 1 second delay
});

// Automatic exponential backoff: 1s, 2s, 4s between retries
```

## 2. API Endpoint Errors

### Scenario: Archive service returns 429 (Rate Limited)

**Error Response:**
```json
{
  "success": false,
  "error": "You're making requests too quickly. Please wait a moment and try again.",
  "errorCode": "RATE_LIMITED",
  "retryAfter": 60,
  "severity": "medium"
}
```

**User Experience:**
- Clear explanation of rate limiting
- Specific wait time shown to user
- Automatic retry after wait period
- Alternative services offered immediately

### Scenario: Server returns 500 (Internal Server Error)

**Implementation:**
```typescript
// In API routes
export async function POST(request: NextRequest) {
  try {
    // Business logic here
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('API Error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Service temporarily unavailable. Please try again later.',
      errorCode: 'INTERNAL_ERROR',
      severity: 'high'
    }, { status: 500 });
  }
}
```

## 3. Form Validation Failures

### Scenario: User enters invalid URL format

**Implementation:**
```typescript
// Zod schema with clear messages
const urlSchema = z.object({
  url: z.string()
    .min(1, 'URL is required')
    .url('Please enter a valid URL (e.g., https://example.com)')
    .refine(
      (url) => !url.includes('localhost'),
      'This domain is not supported'
    )
});

// In component
const validation = validateWithFriendlyErrors(urlSchema, formData);
if (!validation.success) {
  // Shows: "Please enter a valid URL (e.g., https://example.com)"
  setError(validation.errors[0].message);
}
```

**User Experience:**
- Immediate feedback as they type
- Specific guidance on what's wrong
- Examples of correct format
- No technical jargon

### Scenario: Multiple validation errors in contact form

**Error Display:**
```typescript
// Multiple field errors
{
  "success": false,
  "error": "Please check your input and try again.",
  "errorCode": "VALIDATION_FAILED",
  "details": [
    { "field": "email", "message": "Please enter a valid email address" },
    { "field": "message", "message": "Message must be at least 10 characters" }
  ]
}
```

## 4. Authentication/Authorization Errors

### Scenario: API key expired or invalid

**Implementation:**
```typescript
// In API client interceptor
if (error.response?.status === 401) {
  return {
    success: false,
    error: 'Authentication required. Please sign in and try again.',
    errorCode: 'AUTH_REQUIRED',
    severity: 'high'
  };
}
```

**User Experience:**
- Clear explanation of auth requirement
- Link to sign-in page
- Remembers what they were trying to do
- Automatic redirect after successful auth

## 5. Resource Loading Failures

### Scenario: Image fails to load in article reader

**Implementation:**
```typescript
// In article components
<img
  src={article.imageUrl}
  alt={article.title}
  onError={(e) => {
    // Gracefully hide broken image
    (e.target as HTMLImageElement).style.display = 'none';
    
    // Log the failure for monitoring
    errorHandler.handleError(
      new Error('Image failed to load'),
      { 
        action: 'image_load_failure',
        url: article.imageUrl,
        component: 'ArticleReader'
      },
      false // Don't show to user
    );
  }}
/>
```

**Fallback Strategy:**
- Broken images are hidden automatically
- Layout remains intact
- No error shown to user (non-critical)
- Failure is logged for analysis

### Scenario: Critical JavaScript bundle fails to load

**Service Worker Implementation:**
```javascript
// In service-worker.js
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/_next/static/')) {
    event.respondWith(
      caches.match(event.request)
        .then(response => {
          if (response) {
            return response; // Serve from cache
          }
          
          // Try network, fallback to basic functionality
          return fetch(event.request).catch(() => {
            return caches.match('/offline.html');
          });
        })
    );
  }
});
```

## 6. Browser Compatibility Issues

### Scenario: User has JavaScript disabled

**Progressive Enhancement:**
```typescript
// Base functionality works without JavaScript
<form action="/api/extract" method="post">
  <input name="url" required />
  <button type="submit">Extract Article</button>
</form>

// Enhanced with JavaScript
<ProgressiveEnhancement
  feature="advanced-extraction"
  fallback={<BasicForm />}
  requirements={{ javascript: true, fetch: true }}
>
  <AdvancedExtractionForm />
</ProgressiveEnhancement>
```

### Scenario: Older browser missing modern APIs

**Feature Detection:**
```typescript
// Check for required APIs
const ProgressiveEnhancement = ({ children, fallback, requirements }) => {
  const isSupported = useMemo(() => {
    return requirements.every(req => {
      switch (req) {
        case 'fetch': return typeof fetch !== 'undefined';
        case 'localStorage': return typeof localStorage !== 'undefined';
        case 'serviceWorker': return 'serviceWorker' in navigator;
        default: return true;
      }
    });
  }, [requirements]);

  return isSupported ? children : fallback;
};
```

## 7. Offline Usage Patterns

### Scenario: User tries to extract article while offline

**Implementation:**
```typescript
// In hero-section.tsx
const onSubmit = async (data) => {
  if (!navigator.onLine) {
    // Queue for later processing
    offlineManager.queueAction('extract_article', { url: data.url });
    
    toast.info('You\'re offline. This request will be processed when you reconnect.');
    return;
  }
  
  // Normal processing
};
```

**Offline Experience:**
1. User clearly informed they're offline
2. Action is queued automatically
3. User can continue browsing cached content
4. Automatic processing when back online

### Scenario: User browses recently viewed articles offline

**Cached Content Strategy:**
```typescript
// Articles are cached in sessionStorage
const cachedContent = sessionStorage.getItem(`article_content_${url}`);
if (cachedContent && !navigator.onLine) {
  // Serve from cache
  return JSON.parse(cachedContent);
}
```

## 8. Error Recovery Workflows

### Automatic Recovery

```typescript
// Retry with exponential backoff
await errorHandler.retry(
  () => api.post('/api/extract-master', { url }),
  {
    maxAttempts: 3,
    initialDelay: 1000,
    backoffMultiplier: 2,
    retryableErrors: ['NETWORK_ERROR', 'TIMEOUT', 'SERVER_ERROR']
  }
);
```

### User-Initiated Recovery

```typescript
// Error boundary with retry
<ErrorBoundary
  fallback={
    <ErrorFallback
      title="Component failed to load"
      onRetry={() => window.location.reload()}
      showRetry={true}
    />
  }
>
  <ComplexComponent />
</ErrorBoundary>
```

## 9. Performance Considerations

### Error Prevention

- **Input validation** prevents many errors before they occur
- **Type safety** catches errors at compile time
- **Rate limiting** prevents API abuse

### Error Handling Performance

- **Debounced error reporting** prevents spam
- **Lazy loading** of error handling modules
- **Efficient caching** strategies

### Memory Management

```typescript
// Error queue size limits
private readonly MAX_QUEUE_SIZE = 100;

// Automatic cleanup
if (this.errorQueue.length > this.MAX_QUEUE_SIZE) {
  this.errorQueue = this.errorQueue.slice(-this.MAX_QUEUE_SIZE);
}
```

## 10. Testing Error Scenarios

### Simulating Network Failures

```typescript
// In development, simulate network issues
if (process.env.NODE_ENV === 'development' && Math.random() < 0.1) {
  throw new Error('Simulated network failure');
}
```

### Testing Error Boundaries

```typescript
// Test component that throws errors on demand
const ErrorThrowingComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error for error boundary');
  }
  return <div>Normal content</div>;
};
```

### Offline Testing

```typescript
// Simulate offline state
Object.defineProperty(navigator, 'onLine', {
  writable: true,
  value: false
});

// Trigger offline events
window.dispatchEvent(new Event('offline'));
```

## 11. Accessibility Considerations

### Screen Reader Support

```typescript
// Error messages with proper ARIA labels
<div role="alert" aria-live="assertive">
  {error && (
    <p id="error-message" className="sr-only">
      Error: {error}
    </p>
  )}
</div>
```

### Keyboard Navigation

```typescript
// Ensure error recovery actions are keyboard accessible
<Button
  onClick={handleRetry}
  onKeyDown={(e) => e.key === 'Enter' && handleRetry()}
  aria-label="Retry failed operation"
>
  Try Again
</Button>
```

## 12. Production Deployment

### Environment Variables

```bash
# Error logging configuration
NEXT_PUBLIC_ERROR_LOGGING_ENDPOINT=https://api.logging-service.com/errors
NEXT_PUBLIC_SENTRY_DSN=https://your-sentry-dsn
NEXT_PUBLIC_DATADOG_CLIENT_TOKEN=your-datadog-token

# Feature flags
NEXT_PUBLIC_ENABLE_ERROR_BOUNDARY=true
NEXT_PUBLIC_ENABLE_OFFLINE_SUPPORT=true
NEXT_PUBLIC_SHOW_ERROR_DETAILS=false
```

### Monitoring Setup

```typescript
// Sentry integration
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    // Filter out development errors
    if (process.env.NODE_ENV === 'development') {
      return null;
    }
    return event;
  }
});
```

This comprehensive error handling strategy ensures that users have a smooth experience even when things go wrong, while providing developers with the information they need to improve the application continuously.