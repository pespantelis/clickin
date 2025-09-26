import { ShotData } from '@/app/(shared)/shots/[id]/types'
import { qGetMoreShots, qGetShotWithUser } from '@/db/queries'

export async function qGetShot(shotId: string): Promise<ShotData | null> {
  const result = await qGetShotWithUser(shotId)
  if (!result) return null

  const moreShots = await qGetMoreShots(result.user.id, shotId, 4)

  return {
    id: result.id,
    url: result.url,
    width: result.width,
    height: result.height,
    tags: result.tags,
    user: {
      id: result.user.id,
      username: result.user.username,
      name: result.user.name,
      image: result.user.image,
    },
    more: moreShots.map((s) => ({
      id: s.id,
      url: s.url,
      width: s.width,
      height: s.height,
      tags: s.tags,
      user: {
        username: s.user.username,
        name: s.user.name,
        image: s.user.image,
      },
    })),
  }
}
