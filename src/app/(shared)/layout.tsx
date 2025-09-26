import { ReactNode } from 'react'

import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />

    <main className="flex flex-1 flex-col py-16 text-left sm:py-20 [&>*]:w-full">
      {children}
    </main>

    <Footer />
  </div>
)

export default Layout
