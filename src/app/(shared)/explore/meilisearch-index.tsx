'use client'

import { ReactNode } from 'react'
import { Configure, Index } from 'react-instantsearch'

import useIsClient from '@/hooks/use-is-client'
import { photographerAttr, photographersIndex } from '@/lib/meilisearch'

type Props = {
  children: ReactNode
}

export const MeilisearchIndex = ({ children }: Props) => {
  const isClient = useIsClient()

  if (!isClient) {
    return null
  }

  return (
    <Index indexName={photographersIndex('level:desc', 'totalShots:desc')}>
      <Configure
        hitsPerPage={24}
        filters={photographerAttr('totalShots') + '>0'}
      />

      {children}
    </Index>
  )
}
