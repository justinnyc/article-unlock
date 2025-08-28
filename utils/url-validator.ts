export function validateAndSanitizeUrl(url: string): string | null {
  try {
    // Add protocol if missing
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    const urlObj = new URL(url);
    
    // Block certain domains that are known to fail
    const blockedDomains = ['localhost', '127.0.0.1', 'example.com'];
    if (blockedDomains.some(domain => urlObj.hostname.includes(domain))) {
      return null;
    }
    
    return urlObj.href;
  } catch {
    return null;
  }
}