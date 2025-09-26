import { ReactNode } from 'react'

import Copyright from '@/components/copyright'
import SocialLinks from '@/components/social-links'

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-svh flex-col items-center justify-center gap-12 p-6 md:p-10">
    <div className="flex w-full max-w-sm flex-col gap-12">{children}</div>

    <footer className="mx-auto max-w-7xl overflow-hidden">
      <div className="flex justify-center space-x-6">
        <SocialLinks />
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Copyright />
      </p>
    </footer>
  </div>
)

export default Layout
