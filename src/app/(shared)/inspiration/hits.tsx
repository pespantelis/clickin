'use client'

import Link from 'next/link'
import { EllipsisVertical } from 'lucide-react'
import { useInfiniteHits } from 'react-instantsearch'

import routes from '@/app/routes'
import { ShotDropdownMenu } from '@/components/shot-dropdown-menu'
import { ShotItem, ShotsGrid, ShotThumbnail } from '@/components/shots'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Shot } from '@/lib/meilisearch'

export const Hits = () => {
  const { items: shots, isLastPage, showMore } = useInfiniteHits<Shot>()

  return (
    <div className="flex w-full flex-col items-center gap-12">
      <ShotsGrid>
        {shots.map((shot) => (
          <ShotItem key={shot.id} className="space-y-2">
            <ShotThumbnail shot={shot} />
            <div className="flex items-center justify-between gap-4">
              <Link
                href={routes.profile(shot.username)}
                className="flex min-w-0 items-center gap-2"
              >
                <Avatar className="size-6">
                  <AvatarImage src={shot.image} alt={shot.username} />
                </Avatar>
                <span className="truncate text-sm font-medium">
                  {shot.username}
                </span>
              </Link>
              <ShotDropdownMenu
                shotId={shot.id}
                userId={shot.userId}
                align="end"
                alignOffset={2}
                side="top"
                sideOffset={10}
              >
                <EllipsisVertical className="-mr-1 size-6 p-1" />
              </ShotDropdownMenu>
            </div>
          </ShotItem>
        ))}
      </ShotsGrid>

      <div className="flex h-10 items-center">
        {isLastPage ? (
          <span className="text-muted-foreground">
            You&apos;ve reached the end of the list.
          </span>
        ) : (
          <Button variant="outline" onClick={showMore}>
            Load more shots
          </Button>
        )}
      </div>
    </div>
  )
}
