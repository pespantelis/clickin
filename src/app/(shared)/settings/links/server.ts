import { LinkSettings } from '@/app/(shared)/settings/links/types'
import { requireAuth } from '@/lib/auth-helpers'

export async function getLinkSettings(): Promise<LinkSettings> {
  const { user } = await requireAuth()
  return { links: user.links }
}
