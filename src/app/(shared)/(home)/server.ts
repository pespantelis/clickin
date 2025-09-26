import { HomePageData } from '@/app/(shared)/(home)/types'
import { qListShots, qListUsers } from '@/db/queries'

export async function getHomePageInfo(): Promise<HomePageData> {
  return {
    users: await qListUsers(),
    shots: await qListShots(),
  }
}
