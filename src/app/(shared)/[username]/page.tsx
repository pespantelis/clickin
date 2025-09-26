import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ZapIcon } from 'lucide-react'

import { ConnectionsCount } from '@/app/(shared)/[username]/connections-count'
import { PhotographerTabs } from '@/app/(shared)/[username]/photographer-tabs'
import { getPhotographerProfile } from '@/app/(shared)/[username]/server'
import { UserActionButtons } from '@/app/(shared)/[username]/user-action-buttons'
import Container from '@/components/container'
import TFPPopover from '@/components/tfp-popover'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { buildMetadata } from '@/lib/metadata'
import { getLevelLabel as getPhotographerLevelLabel } from '@/lib/photographer'
import { cn } from '@/lib/utils'

interface Props {
  params: Promise<{
    username: string
  }>
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params
  const data = await getPhotographerProfile(params.username)
  if (!data) return { title: 'User Not Found | ClickIn' }

  return buildMetadata(
    data.name || `@${data.username}`,
    `View @${data.username}'s photography portfolio and follow their creative journey on ClickIn.`,
    data.image
  )
}

const Page = async (props: Props) => {
  const params = await props.params
  const photographer = await getPhotographerProfile(params.username)
  if (!photographer) return notFound()

  return (
    <Container>
      <Avatar className="mb-10 h-20 w-20">
        <AvatarImage src={photographer.image} />
      </Avatar>
      <h2 className="mb-3 scroll-m-20 text-3xl font-bold tracking-tight">
        {photographer.name || `@${photographer.username}`}
      </h2>
      <h1 className="mb-6 text-4xl font-bold tracking-tight lg:text-5xl">
        {getPhotographerLevelLabel(photographer.level) + ' Photographer'}
      </h1>
      <div className="flex gap-4">
        <UserActionButtons
          id={photographer.id}
          name={photographer.name}
          connectionStatus={photographer.metadata.connection.status}
        />
      </div>
      <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
        <ConnectionsCount count={photographer.metadata.connection.count} />
        <>
          <span>-</span>
          <div className="flex gap-1">
            <div>
              <span className="mr-1">
                {photographer.tfp ? 'Available' : 'Unavailable'} for
              </span>
              <TFPPopover />
            </div>
            <ZapIcon
              className={cn(
                'mt-0.5 size-2.5 opacity-80',
                photographer.tfp ? 'text-green-500' : 'text-red-500'
              )}
            />
          </div>
        </>
      </div>

      <div className="mt-24">
        <PhotographerTabs data={photographer} />
      </div>
    </Container>
  )
}

export default Page
