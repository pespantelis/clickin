import { requireAuth } from '@/lib/auth-helpers'

export async function getAccountData() {
  const { session, user } = await requireAuth()

  return {
    username: user.username,
    email: session.user.email,
  }
}
