'use client'

import { ReactNode } from 'react'
import { Configure, Index } from 'react-instantsearch'

import useIsClient from '@/hooks/use-is-client'
import { shotAttr, shotsIndex } from '@/lib/meilisearch'

type Props = {
  children: ReactNode
  id: string
}

export const MeilisearchIndex = ({ children, id }: Props) => {
  const isClient = useIsClient()

  if (!isClient) {
    return null
  }

  return (
    <Index indexName={shotsIndex('createdAt:desc')}>
      <Configure hitsPerPage={12} filters={shotAttr('userId') + '=' + id} />

      {children}
    </Index>
  )
}
