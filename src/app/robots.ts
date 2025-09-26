import { MetadataRoute } from 'next'

import { env } from '@/lib/env'

const robots = (): MetadataRoute.Robots => ({
  sitemap: `${env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
  rules: {
    userAgent: '*',
    allow: '/',
    disallow: ['/settings/', '/upload/', '/_next/static/'],
  },
})

export default robots
