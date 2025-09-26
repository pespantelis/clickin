import { Inter } from 'next/font/google'
import { GoogleTagManager } from '@next/third-parties/google'
import { ThemeProvider } from 'next-themes'
import NextTopLoader from 'nextjs-toploader'

import { Toaster } from '@/components/ui/sonner'
import { env } from '@/lib/env'
import { buildMetadata } from '@/lib/metadata'
import { cn } from '@/lib/utils'

import '@/styles/globals.css'

import { Meilisearch } from '@/app/meilisearch'
import { GlobalAlertDialogProvider } from '@/components/global-alert-dialog'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata = buildMetadata(
  'Find Your Perfect Photographer',
  'Discover talented photographers ready to bring your creative vision to life on ClickIn. Connect with professionals for events, product shoots, and creative collaborations.'
)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {env.NODE_ENV === 'production' && env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={env.NEXT_PUBLIC_GTM_ID} />
      )}
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          inter.variable
        )}
      >
        <NextTopLoader
          shadow="1px 0 10px hsl(var(--primary-2)), 1px 0 5px hsl(var(--primary-2))"
          color="hsl(var(--primary))"
          height={2}
          showSpinner={false}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Meilisearch>
            <GlobalAlertDialogProvider>{children}</GlobalAlertDialogProvider>
          </Meilisearch>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
