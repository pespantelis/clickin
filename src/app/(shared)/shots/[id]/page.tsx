import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EllipsisVertical, HashIcon } from 'lucide-react'

import Divider from '@/app/(shared)/shots/[id]/divider'
import { SendMessageButton } from '@/app/(shared)/shots/[id]/send-message-button'
import { qGetShot } from '@/app/(shared)/shots/[id]/server'
import routes from '@/app/routes'
import Container from '@/components/container'
import { ShotDropdownMenu } from '@/components/shot-dropdown-menu'
import { Shots } from '@/components/shots'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { env } from '@/lib/env'
import { buildMetadata } from '@/lib/metadata'
import { getTagLabel } from '@/lib/shot'
import { cn } from '@/lib/utils'

interface Props {
  params: Promise<{
    id: string
  }>
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params
  const data = await qGetShot(params.id)

  if (!data) {
    return {
      title: 'Shot Not Found | ClickIn',
    }
  }

  return {
    ...buildMetadata(
      `Shot by ` + (data.user.name || `@${data.user.username}`),
      `Discover a unique photograph captured by @${data.user.username} on ClickIn. Explore related tags and enjoy more breathtaking shots from talented photographers worldwide.`
    ),
    alternates: {
      canonical: env.NEXT_PUBLIC_APP_URL + `/shots/` + params.id,
    },
  }
}

const Page = async (props: Props) => {
  const params = await props.params
  const data = await qGetShot(params.id)

  if (!data) {
    return notFound()
  }

  return (
    <Container>
      <div className="flex flex-col items-center">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Link
              href={routes.profile(data.user.username)}
              className="flex min-w-0 items-center gap-4"
            >
              <Avatar className="size-12">
                <AvatarImage src={data.user.image} alt={data.user.username} />
              </Avatar>
              <span className="truncate font-medium">{data.user.username}</span>
            </Link>
            <ShotDropdownMenu
              shotId={data.id}
              userId={data.user.id}
              redirectUrl={routes.profile(data.user.username)}
              align="end"
              alignOffset={2}
              side="bottom"
              sideOffset={26}
            >
              <EllipsisVertical className="-mr-1 size-8 p-1" />
            </ShotDropdownMenu>
          </div>
          <Image
            src={data.url}
            alt={'Shot-' + data.id}
            className={cn(
              'rounded-md max-md:max-h-none max-md:w-full',
              data.width > data.height
                ? 'max-h-[40rem] w-auto'
                : 'h-auto max-w-[32rem]'
            )}
            width={data.width}
            height={data.height}
            fetchPriority="high"
            priority
          />
        </div>

        <ul className="mt-8 flex max-w-3xl flex-wrap justify-center">
          {data.tags.map((tag: string) => (
            <li key={tag}>
              <Button size="sm" variant="outline" asChild>
                <Link href={routes.inspiration} className="group m-1">
                  <HashIcon className="group-hover:animate-wiggle" />
                  {getTagLabel(tag)}
                </Link>
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-20 w-full text-center">
          <Divider>
            <SendMessageButton
              recipientId={data.user.id}
              recipientName={data.user.name}
            />
          </Divider>
        </div>

        {data.more.length > 0 && (
          <div className="mt-8 w-full space-y-2">
            <h4 className="scroll-m-20 pt-16 text-lg font-medium tracking-tight">
              More by {data.user.name || `@${data.user.username}`}
            </h4>

            <Shots shots={data.more} className="md:grid-cols-2" />
          </div>
        )}
      </div>
    </Container>
  )
}

export default Page
