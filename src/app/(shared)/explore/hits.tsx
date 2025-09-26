'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { UseHitsProps } from 'react-instantsearch'
import { useHits } from 'react-instantsearch'

import routes from '@/app/routes'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Photographer } from '@/lib/meilisearch'
import { getLevelLabel, Level } from '@/lib/photographer'
import { cn } from '@/lib/utils'

const mapLevelColor = (value: Level) => {
  switch (value) {
    case Level.Amateur:
      return 'bg-teal-600 dark:bg-teal-400'
    case Level.Hobbyist:
      return 'bg-blue-600 dark:bg-blue-400'
    case Level.Professional:
      return 'bg-red-600 dark:bg-red-400'
  }
}

const mapLevelBorderColor = (value: Level) => {
  switch (value) {
    case Level.Amateur:
      return 'border-teal-600 dark:border-teal-400'
    case Level.Hobbyist:
      return 'border-blue-600 dark:border-blue-400'
    case Level.Professional:
      return 'border-red-600 dark:border-red-400'
  }
}

type SampleShotProps = Pick<Photographer, 'name' | 'totalShots' | 'sampleShots'>

const SampleShots = ({ name, totalShots, sampleShots }: SampleShotProps) =>
  sampleShots.map((src, index) => {
    const isBlurred = index === 3 && totalShots > 4

    return (
      <div
        key={index}
        className="relative flex aspect-square items-center justify-center overflow-hidden rounded-md"
      >
        <Image
          src={src}
          alt={`Sample image ${index + 1} by ${name}`}
          className={cn('object-cover', { 'blur-[2px]': isBlurred })}
          sizes="(max-width: 640px) 150px, (max-width: 1280px) 100px, 60px"
          fill
        />

        {isBlurred && (
          <div className="absolute flex h-11 w-11 flex-col items-center justify-center rounded-full bg-primary p-2 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
            <span className="text-xs font-medium">
              +{totalShots - 3 /* exclude the first 3 samples */}
            </span>
          </div>
        )}
      </div>
    )
  })

export const Hits = (props: UseHitsProps<Photographer>) => {
  const { items } = useHits(props)

  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Link key={item.id} href={routes.profile(item.username)}>
          <Card className="flex flex-col transition-shadow hover:shadow-lg dark:hover:shadow-secondary">
            <div className="relative flex flex-col items-center p-4">
              <div
                className={cn(
                  'mb-4 rounded-full border p-1',
                  mapLevelBorderColor(item.level)
                )}
              >
                <Avatar className="h-32 w-32">
                  <AvatarImage src={item.image} alt={item.name} />
                </Avatar>
              </div>
              <Badge
                className={cn('absolute bottom-6', mapLevelColor(item.level))}
              >
                {getLevelLabel(item.level)}
              </Badge>
              {item.tfp && (
                <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <span className="mt-px text-[0.625rem] font-medium">TFP</span>
                </div>
              )}
            </div>
            <div className="px-4 pb-4 text-center">
              <h2 className="mb-2 truncate font-semibold">
                {item.name || `@${item.username}`}
              </h2>
              <div className="flex items-center justify-center text-sm text-muted-foreground">
                {item.location ? (
                  <span className="truncate">{item.location}</span>
                ) : (
                  '-'
                )}
              </div>
            </div>
            <div className="relative px-4 pb-4">
              <div className="flex justify-center gap-2 [&>*]:w-[calc(25%-theme(gap[1.5]))]">
                <SampleShots
                  name={item.name}
                  totalShots={item.totalShots}
                  sampleShots={item.sampleShots}
                />
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  )
}
