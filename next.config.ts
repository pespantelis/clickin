import type { NextConfig } from 'next'

import { env } from './src/lib/env'

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://*.googletagmanager.com https://cdn.jsdelivr.net/npm/browser-image-compression@2.0.2/dist/browser-image-compression.js;
  connect-src 'self' ${env.NEXT_PUBLIC_MEILISEARCH_HOST_URL} ${env.NEXT_PUBLIC_APP_URL} https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com;
  img-src 'self' blob: data: https://*.google-analytics.com https://*.googletagmanager.com https://i.pravatar.cc;
  worker-src 'self' blob:;
  style-src 'self' 'unsafe-inline';
  frame-src 'self' https://challenges.cloudflare.com;
  form-action 'self';
`

const nextConfig: NextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: cspHeader.replace(/\n/g, ''),
        },
      ],
    },
  ],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.pravatar.cc' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
}

export default nextConfig
