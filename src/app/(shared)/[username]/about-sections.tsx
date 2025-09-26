import { ReactNode } from 'react'
import dayjs from 'dayjs'

import { detectLinkIcon } from '@/components/link-icons'
import Underlined from '@/components/underlined'
import { getLevelLabel as getPhotographerLevelLabel } from '@/lib/photographer'

interface Props {
  children: ReactNode
  title: string
}

const Section = ({ children, title }: Props) => (
  <section className="flex grow">
    <div className="flex grow flex-col">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-4 flow-root grow fill-muted-foreground text-sm text-muted-foreground">
        {children}
      </div>
    </div>
  </section>
)

const Root = ({ children }: { children: ReactNode }) => (
  <div className="mx-2 flex flex-col space-y-12 sm:mx-3 md:flex-row md:space-x-24 md:space-y-0">
    {children}
  </div>
)

const Column = ({ children }: { children: ReactNode }) => (
  <div className="flex-1 space-y-12">{children}</div>
)

const Bio = ({ value, username }: { value: string; username: string }) => (
  <Section title="Biography">
    <span className="whitespace-pre-line">
      {value || `@${username} has not written a bio yet.`}
    </span>
  </Section>
)

const Location = ({ value }: { value: string }) => (
  <Section title="Location">
    {value ? (
      <Underlined
        href={'https://www.google.com/maps/search/' + value}
        target="_blank"
      >
        {value}
      </Underlined>
    ) : (
      'Not specified'
    )}
  </Section>
)

const PhotographerLevel = ({ value }: { value: string }) => (
  <Section title="Level">
    <span className="whitespace-pre-line">
      {getPhotographerLevelLabel(value)}
    </span>
  </Section>
)

const MemberSince = ({ value }: { value: string }) => (
  <Section title="Member since">{dayjs(value).format('MMMM YYYY')}</Section>
)

const Links = ({ items }: { items: string[] }) => (
  <Section title="Connect">
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="-mx-1 h-8 w-8 p-1">{detectLinkIcon(item)}</div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm">
              <Underlined href={item} target="_blank">
                {item}
              </Underlined>
            </p>
          </div>
        </li>
      ))}
    </ul>
    {items.length === 0 && 'Not specified'}
  </Section>
)

export { Root, Column, Bio, Location, PhotographerLevel, MemberSince, Links }
