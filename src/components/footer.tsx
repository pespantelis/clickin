import Link from 'next/link'

import routes from '@/app/routes'
import Copyright from '@/components/copyright'
import SocialLinks from '@/components/social-links'
import { ToggleThemeButton } from '@/components/toggle-theme'

const links = [
  { name: 'Terms', path: routes.terms, external: false },
  { name: 'Privacy', path: routes.privacy, external: false },
  { name: 'Contact', path: routes.contact, external: false },
  { name: 'About', path: routes.about, external: false },
]

export const Footer = () => (
  <footer aria-labelledby="footer-heading">
    <h2 id="footer-heading" className="sr-only">
      Footer
    </h2>
    <div className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
      <div className="flex items-center max-sm:flex-col max-sm:space-y-8 sm:justify-between">
        <nav
          className="-my-2 flex flex-wrap justify-center gap-x-6 max-sm:max-w-xs md:gap-x-10"
          aria-label="Footer"
        >
          {links.map((link) =>
            link.external ? (
              <a
                key={link.name}
                href={link.path}
                target="_blank"
                className="my-2 text-sm leading-7 text-foreground/60 hover:text-foreground/80"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                href={link.path}
                className="my-2 text-sm leading-7 text-foreground/60 hover:text-foreground/80"
              >
                {link.name}
              </Link>
            )
          )}
        </nav>
        <div className="space-x-1 text-foreground max-sm:hidden">
          <ToggleThemeButton className="opacity-60 hover:opacity-100" />
        </div>
        <div className="flex space-x-6 sm:hidden">
          <SocialLinks />
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t pt-8">
        <p className="text-center text-xs leading-5 text-foreground/60">
          <Copyright />
        </p>
        <div className="space-x-1 text-foreground sm:hidden">
          <ToggleThemeButton className="opacity-60 hover:opacity-100" />
        </div>
        <div className="flex space-x-6 max-sm:hidden">
          <SocialLinks />
        </div>
      </div>
    </div>
  </footer>
)
