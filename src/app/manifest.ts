import type { MetadataRoute } from 'next'

const manifest = (): MetadataRoute.Manifest => ({
  id: '/',
  name: 'ClickIn',
  short_name: 'ClickIn',
  description: 'Find your perfect photographer on ClickIn',
  start_url: '/',
  display: 'standalone',
  background_color: '#0077B5',
  theme_color: '#0077B5',
  icons: [
    {
      src: '/images/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/images/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png',
    },
  ],
})

export default manifest
