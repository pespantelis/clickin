'use client'

import * as React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { MenuIcon, UploadIcon } from 'lucide-react'

import routes from '@/app/routes'
import { SignedIn, SignedOut } from '@/components/auth-wrapper'
import BrandLogo from '@/components/brand-logo'
import Container from '@/components/container'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
  NavigationMenuViewport,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import UserButton from '@/components/user-button'

export const Navbar = () => (
  <Container>
    <NavigationMenu className="h-24 w-full max-w-none justify-between py-4">
      <div className="flex items-center space-x-4 md:space-x-6">
        <div className="flex flex-shrink-0 items-center">
          <Link href={routes.home}>
            <BrandLogo className="h-12 w-12" />
          </Link>
        </div>
        <div className="flex items-center md:hidden">
          <MobileMenu />
        </div>
        <div className="relative">
          <NavigationMenuList className="relative text-foreground/60 max-md:hidden">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  className={navigationMenuTriggerStyle()}
                  href={routes.explore}
                >
                  Explore
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  className={navigationMenuTriggerStyle()}
                  href={routes.inspiration}
                >
                  Inspiration
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <SignedIn>
          <Button variant="secondary" size="sm" asChild>
            <Link href={routes.upload} className="upload-icon-transition">
              <UploadIcon className="opacity-60" /> Upload image
            </Link>
          </Button>

          <UserButton />
        </SignedIn>

        <SignedOut>
          <div className="space-x-2">
            <Button variant="ghost" asChild>
              <Link href={routes.signIn}>Sign in</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={routes.signUp}>Get started</Link>
            </Button>
          </div>
        </SignedOut>
      </div>
    </NavigationMenu>
  </Container>
)

export const MobileMenu = () => {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <MenuIcon />
          <span className="sr-only">Open main menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64">
        <SheetHeader className="items-start px-2">
          <SheetTitle asChild>
            <Link href={routes.home} onClick={() => setOpen(false)}>
              <BrandLogo className="h-12 w-12" />
            </Link>
          </SheetTitle>
          <SheetDescription className="hidden" />
        </SheetHeader>

        <nav className="flex flex-col gap-4 pt-8">
          <Link
            href={routes.explore}
            onClick={() => setOpen(false)}
            className="flex items-center rounded-md px-2 py-2 transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span>Explore</span>
          </Link>
          <Link
            href={routes.inspiration}
            onClick={() => setOpen(false)}
            className="flex items-center rounded-md px-2 py-2 transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span>Inspiration</span>
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<typeof Link>,
  React.ComponentPropsWithoutRef<typeof Link>
>(({ title, children, ...props }, ref) => (
  <NavigationMenuLink asChild>
    <Link
      ref={ref}
      className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
      {...props}
    >
      <div className="flex items-center gap-1 text-sm font-medium leading-none">
        {title}
      </div>
      <p className="line-clamp-3 text-sm leading-snug text-muted-foreground">
        {children}
      </p>
    </Link>
  </NavigationMenuLink>
))
ListItem.displayName = 'ListItem'
