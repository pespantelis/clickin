'use client'

import { ReactNode } from 'react'
import { instantMeiliSearch } from '@meilisearch/instant-meilisearch'
import { InstantSearchNext } from 'react-instantsearch-nextjs'

import { env } from '@/lib/env'

const { searchClient } = instantMeiliSearch(
  env.NEXT_PUBLIC_MEILISEARCH_HOST_URL,
  env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
  {
    keepZeroFacets: true,
  }
)

type Props = {
  children: ReactNode
}

export const Meilisearch = ({ children }: Props) => (
  <InstantSearchNext
    searchClient={searchClient}
    future={{
      preserveSharedStateOnUnmount: true,
    }}
  >
    {children}
  </InstantSearchNext>
)
