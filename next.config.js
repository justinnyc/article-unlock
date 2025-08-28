/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { 
    unoptimized: true 
  },
  compress: true,
  poweredByHeader: false,
  
  // Optimize for production
  swcMinify: true,
  
  // Bolt Hosting optimizations
  experimental: {
    optimizeCss: false,
    serverComponentsExternalPackages: ['jsdom'],
  },
  
  // Handle redirects that were previously in _redirects or netlify.toml
  async redirects() {
    return [
      // Add any redirects that were previously handled by Netlify
      // Example:
      // {
      //   source: '/old-path',
      //   destination: '/new-path',
      //   permanent: true,
      // },
    ];
  },
  
  // Custom headers that were previously in _headers file
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;