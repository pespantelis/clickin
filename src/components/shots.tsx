import { ComponentProps, forwardRef } from 'react'
import Link from 'next/link'

import routes from '@/app/routes'
import { Thumbnail } from '@/components/thumbnail'
import { cn } from '@/lib/utils'

type ShotsProps = {
  shots: { id: string; url: string }[]
} & ComponentProps<typeof ShotsGrid>

const Shots = ({ className, shots, ...props }: ShotsProps) => (
  <ShotsGrid className={className} {...props}>
    {shots.map((shot) => (
      <ShotItem key={shot.id}>
        <ShotThumbnail shot={shot} />
      </ShotItem>
    ))}
  </ShotsGrid>
)
Shots.displayName = 'Shots'

const ShotsGrid = forwardRef<HTMLUListElement, ComponentProps<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      className={cn(
        'grid w-full grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        className
      )}
      {...props}
    />
  )
)
ShotsGrid.displayName = 'ShotsGrid'

const ShotItem = forwardRef<HTMLLIElement, ComponentProps<'li'>>(
  (props, ref) => <li ref={ref} {...props} />
)
ShotItem.displayName = 'ShotItem'

type ShotThumbnailProps = {
  shot: { id: string; url: string }
}

const ShotThumbnail = ({ shot }: ShotThumbnailProps) => (
  <Link href={routes.shot(shot.id)}>
    <div className="group overflow-hidden rounded-lg">
      <Thumbnail src={shot.url} />
    </div>
  </Link>
)
ShotThumbnail.displayName = 'ShotThumbnail'

export { Shots, ShotsGrid, ShotItem, ShotThumbnail }
