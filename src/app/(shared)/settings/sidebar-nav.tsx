'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import routes from '@/app/routes'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  {
    title: 'Profile',
    href: routes.settings,
  },
  {
    title: 'Links',
    href: routes.linksSettings,
  },
  {
    title: 'Work',
    href: routes.workSettings,
  },
  {
    title: 'Account',
    href: routes.accountSettings,
  },
]

const SidebarNav = () => {
  const pathname = usePathname()

  return (
    <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            pathname === item.href
              ? 'bg-muted hover:bg-muted'
              : 'hover:bg-transparent hover:underline',
            'justify-start'
          )}
        >
          {item.title}
        </Link>
      ))}
    </nav>
  )
}

export { SidebarNav }
