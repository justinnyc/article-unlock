// Environment detection utilities for WebContainer compatibility

export function isWebContainer(): boolean {
  // Detect if running in Bolt.new WebContainer or similar environments
  if (typeof window !== 'undefined') {
    return window.location.hostname.includes('webcontainer') || 
           window.location.hostname.includes('stackblitz') ||
           window.location.hostname.includes('bolt.new') ||
           window.location.hostname.includes('credentialless-staticblitz');
  }
  
  // Server-side detection
  return process.env.NODE_ENV === 'development' && 
         (!!process.env.VERCEL || 
          !!process.env.STACKBLITZ || 
          !!process.env.WEBCONTAINER ||
          !!process.env.HOSTNAME?.includes('stackblitz') ||
          !!process.env.HOSTNAME?.includes('webcontainer'));
}

function getExtractMethod(): 'client' | 'server' {
  return isWebContainer() ? 'client' : 'server';
}

function canUseServerSideFetch(): boolean {
  return !isWebContainer();
}

function getEnvironmentInfo() {
  return {
    isWebContainer: isWebContainer(),
    extractMethod: getExtractMethod(),
    canUseServerSideFetch: canUseServerSideFetch(),
    nodeEnv: process.env.NODE_ENV,
    hostname: typeof window !== 'undefined' ? window.location.hostname : process.env.HOSTNAME
  };
}