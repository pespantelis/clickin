'use client'

import { ReactNode } from 'react'

import { useSession } from '@/lib/auth-client'

interface SignedInProps {
  children: ReactNode
  fallback?: ReactNode
}

interface SignedOutProps {
  children: ReactNode
  fallback?: ReactNode
}

export function SignedIn({ children, fallback = null }: SignedInProps) {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return <>{fallback}</>
  }

  return session?.user ? <>{children}</> : <>{fallback}</>
}

export function SignedOut({ children, fallback = null }: SignedOutProps) {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return <>{fallback}</>
  }

  return !session?.user ? <>{children}</> : <>{fallback}</>
}
