import { ProfileSettings } from '@/app/(shared)/settings/(profile)/types'
import { requireAuth } from '@/lib/auth-helpers'

export async function getProfileSettings(): Promise<ProfileSettings> {
  const { user } = await requireAuth()

  return {
    name: user.name,
    bio: user.bio,
    location: user.location,
    image: user.image || '',
  }
}
