import { Metadata } from 'next'
import { SlidersHorizontalIcon } from 'lucide-react'

import { Filters } from '@/app/(shared)/explore/filters'
import { Hits } from '@/app/(shared)/explore/hits'
import { HitsTitle } from '@/app/(shared)/explore/hits-title'
import { MeilisearchIndex } from '@/app/(shared)/explore/meilisearch-index'
import routes from '@/app/routes'
import Container from '@/components/container'
import { ClearRefinements } from '@/components/instant-search/clear-refinements'
import { Pagination } from '@/components/instant-search/pagination'
import { PageHeading } from '@/components/page-heading'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { env } from '@/lib/env'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  ...buildMetadata(
    'Discover Talented Photographers',
    'Explore a curated collection of photographers from diverse backgrounds and styles. Connect with creative talents and find inspiration for your next project on ClickIn.'
  ),
  alternates: {
    canonical: env.NEXT_PUBLIC_APP_URL + routes.explore,
  },
}

const Page = () => (
  <Container>
    <MeilisearchIndex>
      <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
        <div className="flex items-baseline space-x-4 max-lg:hidden">
          <PageHeading>Filters</PageHeading>
          <ClearRefinements className="text-sm text-sky-500 hover:text-sky-600 hover:no-underline dark:hover:text-sky-400" />
        </div>
        <HitsTitle className="col-span-3">Photographers</HitsTitle>
      </div>

      <div className="pt-12 lg:grid lg:grid-cols-4 lg:gap-x-8">
        <div>
          <aside>
            <h2 className="sr-only">Filters</h2>

            <Filters className="max-lg:hidden" />

            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <SlidersHorizontalIcon /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader className="text-left">
                    <div className="space-x-4">
                      <SheetTitle
                        className="text-2xl font-medium tracking-tight"
                        asChild
                      >
                        <span>Filters</span>
                      </SheetTitle>
                      <ClearRefinements className="text-sm text-sky-500 hover:text-sky-600 hover:no-underline dark:hover:text-sky-400" />
                    </div>
                    <SheetDescription className="hidden" />
                  </SheetHeader>
                  <Filters className="mt-12" />
                </SheetContent>
              </Sheet>
            </div>
          </aside>
        </div>

        <div className="mt-6 space-y-12 lg:col-span-3 lg:mt-0">
          <Hits />
          <Pagination />
        </div>
      </div>
    </MeilisearchIndex>
  </Container>
)

export default Page
