import { headers } from 'next/headers'

import { qGetUser } from '@/db/queries'
import { auth } from '@/lib/auth'

export async function getServerSession() {
  return await auth.api.getSession({
    headers: await headers(),
  })
}

export async function requireAuth() {
  const session = await getServerSession()
  if (!session?.user?.id) throw new Error('Unauthorized')

  const user = await qGetUser(session.user.id)
  if (!user) throw new Error('User not found')

  return { session, user }
}
