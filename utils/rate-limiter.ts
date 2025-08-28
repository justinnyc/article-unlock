const RATE_LIMIT_KEY = 'archive_rate_limit';
const MAX_REQUESTS_PER_MINUTE = 10;

export function checkRateLimit(): boolean {
  // Only run on client
  if (typeof window === 'undefined') {
    return true; // Allow on server
  }

  const now = Date.now();
  const stored = localStorage.getItem(RATE_LIMIT_KEY);
  const requests = stored ? JSON.parse(stored) : [];
  
  // Remove requests older than 1 minute
  const recentRequests = requests.filter((time: number) => now - time < 60000);
  
  if (recentRequests.length >= MAX_REQUESTS_PER_MINUTE) {
    return false;
  }
  
  // Add current request
  recentRequests.push(now);
  localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(recentRequests));
  
  return true;
}