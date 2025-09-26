'use client'

import Link from 'next/link'

import routes from '@/app/routes'
import { Button, ButtonProps } from '@/components/ui/button'
import { useSession } from '@/lib/auth-client'

const AuthRequiredButton = ({ children, onClick, ...props }: ButtonProps) => {
  const { data: session } = useSession()

  if (!session?.user) {
    return (
      <Button asChild {...props}>
        <Link href={routes.signIn}>{children}</Link>
      </Button>
    )
  }

  return (
    <Button onClick={onClick} {...props}>
      {children}
    </Button>
  )
}

export { AuthRequiredButton }
