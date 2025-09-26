import { AboutPageData } from '@/app/(shared)/(marketing)/about/types'
import { qCountShotsAndUsers } from '@/db/queries'

export async function getAboutPageInfo(): Promise<AboutPageData> {
  const result = await qCountShotsAndUsers()

  return {
    photographersCount: result?.usersCount || 0,
    shotsCount: result?.shotsCount || 0,
  }
}
