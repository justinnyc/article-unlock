const SERVICE_SUCCESS_KEY = 'service_successes';

export function saveSuccessfulArchive(url: string, serviceName: string): void {
  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return; // Skip during SSR
  }

  try {
    const domain = new URL(url).hostname;
    const successes = JSON.parse(localStorage.getItem(SERVICE_SUCCESS_KEY) || '{}');
    
    // Track success count for each service per domain
    if (!successes[domain]) {
      successes[domain] = {};
    }
    
    if (!successes[domain][serviceName]) {
      successes[domain][serviceName] = 0;
    }
    
    successes[domain][serviceName]++;
    
    localStorage.setItem(SERVICE_SUCCESS_KEY, JSON.stringify(successes));
  } catch (error) {
    console.error('Error saving service success:', error);
  }
}

function getRecommendedService(url: string): string | null {
  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return null; // Return null during SSR
  }

  try {
    const domain = new URL(url).hostname;
    const successes = JSON.parse(localStorage.getItem(SERVICE_SUCCESS_KEY) || '{}');
    
    if (!successes[domain]) {
      return null;
    }
    
    // Find the service with the most successes for this domain
    let bestService = null;
    let maxSuccesses = 0;
    
    for (const [serviceName, count] of Object.entries(successes[domain])) {
      if ((count as number) > maxSuccesses) {
        maxSuccesses = count as number;
        bestService = serviceName;
      }
    }
    
    return bestService;
  } catch (error) {
    console.error('Error getting recommended service:', error);
    return null;
  }
}

function getServiceStats(): Record<string, Record<string, number>> {
  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return {}; // Return empty object during SSR
  }

  try {
    return JSON.parse(localStorage.getItem(SERVICE_SUCCESS_KEY) || '{}');
  } catch (error) {
    console.error('Error getting service stats:', error);
    return {};
  }
}