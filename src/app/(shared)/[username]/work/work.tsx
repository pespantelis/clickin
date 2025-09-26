'use client'

import { useEffect, useRef } from 'react'
import { EllipsisVertical } from 'lucide-react'
import { useInfiniteHits } from 'react-instantsearch'

import NoShots from '@/app/(shared)/[username]/work/no-shots'
import { ShotDropdownMenu } from '@/components/shot-dropdown-menu'
import { ShotItem, ShotsGrid, ShotThumbnail } from '@/components/shots'
import { Shot } from '@/lib/meilisearch'

const Work = () => {
  const { items, isLastPage, showMore, results } = useInfiniteHits<Shot>()
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (sentinelRef.current !== null) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isLastPage) {
            showMore()
          }
        })
      })

      observer.observe(sentinelRef.current)

      return () => {
        observer.disconnect()
      }
    }
  }, [isLastPage, showMore])

  if (items.length === 0) {
    return <NoShots />
  }

  return (
    <div>
      <ShotsGrid className="md:grid-cols-2 lg:grid-cols-3">
        {items.map((shot) => (
          <ShotItem key={shot.id} className="group relative">
            <ShotThumbnail shot={shot} />
            <div className="absolute right-2 top-3">
              <ShotDropdownMenu
                shotId={shot.id}
                userId={shot.userId}
                align="end"
                alignOffset={-6}
                side="bottom"
              >
                <span className="relative">
                  <EllipsisVertical className="absolute" />
                  <EllipsisVertical
                    strokeWidth={2.5}
                    className="stroke-background/60"
                  />
                </span>
              </ShotDropdownMenu>
            </div>
          </ShotItem>
        ))}
      </ShotsGrid>

      <div ref={sentinelRef} aria-hidden="true" />

      {isLastPage && (results?.nbPages || 0) > 1 && (
        <div className="mt-12">
          <span className="text-muted-foreground">
            You&apos;ve reached the end of the list.
          </span>
        </div>
      )}
    </div>
  )
}

export default Work
