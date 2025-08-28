import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Article Unlocker - Bypass Paywalls Free',
    short_name: 'Article Unlocker',
    description: 'Bypass paywalls instantly and read articles from 50+ major news sites',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#3B82F6',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en',
    dir: 'ltr',
    categories: ['productivity', 'utilities', 'news', 'education'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    screenshots: [
      {
        src: '/screenshot-wide.png',
        sizes: '1280x720',
        type: 'image/png',
      },
      {
        src: '/screenshot-narrow.png',
        sizes: '750x1334',
        type: 'image/png',
      },
    ],
    shortcuts: [
      {
        name: 'Unlock Article',
        short_name: 'Unlock',
        description: 'Quickly unlock a paywalled article',
        url: '/?action=unlock',
        icons: [
          {
            src: '/shortcut-unlock.png',
            sizes: '96x96',
            type: 'image/png',
          },
        ],
      },
      {
        name: 'How It Works',
        short_name: 'Help',
        description: 'Learn how the service works',
        url: '/how-it-works',
        icons: [
          {
            src: '/shortcut-help.png',
            sizes: '96x96',
            type: 'image/png',
          },
        ],
      },
    ],
  };
}