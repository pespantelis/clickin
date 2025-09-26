import { MeiliSearch } from 'meilisearch'

import { env } from '@/lib/env'
import { Level, Style, Topic } from '@/lib/photographer'

const client = new MeiliSearch({
  host: env.NEXT_PUBLIC_MEILISEARCH_HOST_URL,
  apiKey: env.MEILISEARCH_API_KEY,
})

export const meilisearch = {
  photographers: client.index('photographers'),
  shots: client.index('shots'),
}

export type MSPhotographer = {
  id: string
  name?: string
  username?: string
  image?: string
  level?: Level
  location?: string
  tfp?: boolean
  totalShots?: number
  sampleShots?: string[]
  topics?: Topic[]
  styles?: Style[]
}

export type MSShot = {
  id: string
  userId: string
  username: string
  image: string
  url: string
  createdAt: number
  tags: string[]
}
