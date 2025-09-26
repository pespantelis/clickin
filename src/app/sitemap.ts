import type { MetadataRoute } from 'next'

import routes from '@/app/routes'
import { env } from '@/lib/env'

type ChangeFrequency = MetadataRoute.Sitemap[0]['changeFrequency']

const buildItem = (
  path: string,
  frequency: ChangeFrequency,
  priority: number
) => ({
  url: `${env.NEXT_PUBLIC_APP_URL}${path}`.replace(/\/$/, ''),
  lastModified: new Date(),
  changeFrequency: frequency,
  priority: priority,
})

const sitemap = (): MetadataRoute.Sitemap => [
  buildItem(routes.home, 'daily', 1.0),
  buildItem(routes.about, 'yearly', 0.9),
  buildItem(routes.explore, 'daily', 0.8),
  buildItem(routes.inspiration, 'hourly', 0.8),
  buildItem(routes.contact, 'yearly', 0.5),
  buildItem(routes.signIn, 'yearly', 0.4),
  buildItem(routes.signUp, 'yearly', 0.4),
  buildItem(routes.terms, 'monthly', 0.3),
  buildItem(routes.privacy, 'monthly', 0.3),
]

export default sitemap
