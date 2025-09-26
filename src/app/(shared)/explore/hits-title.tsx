'use client'

import { ReactNode } from 'react'
import { useHits, type UseHitsProps } from 'react-instantsearch'

import { PageHeading } from '@/components/page-heading'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  className?: string
} & UseHitsProps

const HitsTitle = ({ children, className, ...props }: Props) => {
  const { results } = useHits(props)

  return (
    <div className={cn('flex items-baseline', className)}>
      <PageHeading>{children}</PageHeading>
      <span className="mb-[2.5px] ml-3 text-sm text-muted-foreground">
        ({results?.nbHits ?? 0})
      </span>
    </div>
  )
}

export { HitsTitle }
