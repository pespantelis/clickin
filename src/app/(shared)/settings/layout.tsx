import { PropsWithChildren } from 'react'
import { redirect } from 'next/navigation'

import { SidebarNav } from '@/app/(shared)/settings/sidebar-nav'
import routes from '@/app/routes'
import Container from '@/components/container'
import { PageHeading } from '@/components/page-heading'
import { Separator } from '@/components/ui/separator'
import { getServerSession } from '@/lib/auth-helpers'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata(
  'Manage Your Settings',
  'Customize your ClickIn experience by updating your profile, account, and work settings. Control your preferences and optimize your interactions on the platform.'
)

const Layout = async ({ children }: PropsWithChildren) => {
  const session = await getServerSession()
  if (!session?.user) {
    redirect(routes.signIn)
  }

  return (
    <Container>
      <div className="space-y-6 pb-16">
        <div className="space-y-0.5">
          <PageHeading>Settings</PageHeading>
          <p className="text-muted-foreground">
            Manage your settings to personalize your experience and enhance your
            visibility in the community.
          </p>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          <aside className="-mx-4 lg:w-1/5">
            <SidebarNav />
          </aside>
          <div className="flex-1 lg:max-w-2xl">{children}</div>
        </div>
      </div>
    </Container>
  )
}

export default Layout
