'use client'

import { RefinementListItem } from 'instantsearch.js/es/connectors/refinement-list/connectRefinementList'

import { InfoIcon } from '@/app/(shared)/explore/info-icon'
import { MoreFiltersAlert } from '@/app/(shared)/explore/more-filters-alert'
import {
  RefinementList,
  RefinementListItems,
} from '@/components/instant-search/refinement-list'
import { ShowMoreButton } from '@/components/instant-search/show-more-button'
import { ToggleRefinement } from '@/components/instant-search/toggle-refinement'
import TFPPopover from '@/components/tfp-popover'
import { Photographer } from '@/lib/meilisearch'
import { getLevelLabel, getStyleLabel, getTopicLabel } from '@/lib/photographer'
import { nameof } from '@/lib/utils'

const transformLevelItems = (items: RefinementListItem[]) =>
  items.map((item) => ({
    ...item,
    label: getLevelLabel(item.value),
  }))

const transformTopicItems = (items: RefinementListItem[]) =>
  items.map((item) => ({
    ...item,
    label: getTopicLabel(item.value),
  }))

const transformStyleItems = (items: RefinementListItem[]) =>
  items.map((item) => ({
    ...item,
    label: getStyleLabel(item.value),
  }))

export const Filters = ({ className }: { className?: string }) => (
  <div className={className}>
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center space-x-2.5">
          <span className="font-medium">TFP</span>
          <TFPPopover side="right" alignOffset={2} sideOffset={4}>
            <InfoIcon />
          </TFPPopover>
        </div>

        <ToggleRefinement attribute={nameof<Photographer>('tfp')}>
          Available
        </ToggleRefinement>
      </div>

      <div className="space-y-4">
        <span className="font-medium">Level</span>

        <div>
          <RefinementList
            attribute={nameof<Photographer>('level')}
            transformItems={transformLevelItems}
            sortBy={['name:desc']}
          >
            <RefinementListItems />
          </RefinementList>
        </div>
      </div>

      <div className="space-y-4">
        <span className="font-medium">Topics</span>

        <div>
          <RefinementList
            attribute={nameof<Photographer>('topics')}
            transformItems={transformTopicItems}
            showMore
            showMoreLimit={1000}
          >
            <RefinementListItems />
            <ShowMoreButton className="text-muted-foreground" />
          </RefinementList>
        </div>
      </div>

      <div className="space-y-4">
        <span className="font-medium">Styles</span>

        <div>
          <RefinementList
            attribute={nameof<Photographer>('styles')}
            transformItems={transformStyleItems}
            showMore
            showMoreLimit={1000}
          >
            <RefinementListItems />
            <ShowMoreButton className="text-muted-foreground" />
          </RefinementList>
        </div>
      </div>
    </div>

    <MoreFiltersAlert />
  </div>
)
