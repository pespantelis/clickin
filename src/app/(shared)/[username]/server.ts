import type { PhotographerProfile } from '@/app/(shared)/[username]/types'
import {
  qGetConnection,
  qGetConnectionsCount,
  qGetUser,
  qGetUserByUsername,
} from '@/db/queries'
import { getServerSession } from '@/lib/auth-helpers'

export async function getPhotographerProfile(
  username: string
): Promise<PhotographerProfile | null> {
  const session = await getServerSession()
  const viewerAuthId = session?.user?.id

  const user = await qGetUserByUsername(username)
  if (!user) return null

  let status: 'connected' | 'requested' | 'received' | 'none' = 'none'
  let count = 0

  if (viewerAuthId && viewerAuthId !== user.id) {
    const viewerUser = await qGetUser(viewerAuthId)
    if (viewerUser) {
      const c = await qGetConnection(viewerUser.id, user.id)
      if (c) {
        if (c.status === 'accepted') {
          status = 'connected'
        } else if (c.status === 'pending') {
          if (c.senderId === viewerUser.id) {
            status = 'requested'
          } else {
            status = 'received'
          }
        }
      }
    }
  }

  count = await qGetConnectionsCount(user.id)

  return {
    id: user.id,
    username: user.username,
    name: user.name,
    image: user.image,
    level: user.level,
    tfp: user.tfp,
    topics: user.topics,
    styles: user.styles,
    bio: user.bio,
    location: user.location,
    links: user.links,
    createdAt: user.createdAt.toISOString(),
    metadata: { connection: { status, count } },
  }
}
