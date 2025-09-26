'use client'

import * as React from 'react'
import { type RefinementListRenderState } from 'instantsearch.js/es/connectors/refinement-list/connectRefinementList'
import {
  useRefinementList,
  type UseRefinementListProps,
} from 'react-instantsearch'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export const RefinementListContext = React.createContext<
  RefinementListRenderState | undefined
>(undefined)

const useRefinementListContext = () => {
  const context = React.useContext(RefinementListContext)
  if (context === undefined) {
    throw new Error(
      'useRefinementListContext must be used within a RefinementListProvider'
    )
  }

  return context
}

const RefinementListItems = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'ul'>
>(({ className, ...props }, ref) => {
  const { items, refine } = useRefinementListContext()

  return (
    <ul ref={ref} className={cn('space-y-2', className)} {...props}>
      {items.map((item) => (
        <li key={item.value}>
          <Label className="flex items-center space-x-2">
            <Checkbox
              checked={item.isRefined}
              disabled={item.count === 0}
              value={item.value}
              onCheckedChange={() => refine(item.value)}
            />
            <div className="space-x-1">
              <span>{item.label}</span>
              <small className="font-light text-muted-foreground">
                ({item.count})
              </small>
            </div>
          </Label>
        </li>
      ))}
    </ul>
  )
})
RefinementListItems.displayName = 'RefinementListItems'

type RefinementListProps = UseRefinementListProps & {
  children: React.ReactNode
}

const RefinementList = ({ children, ...props }: RefinementListProps) => {
  const state = useRefinementList(props)

  return (
    <RefinementListContext.Provider value={state}>
      {children}
    </RefinementListContext.Provider>
  )
}
RefinementList.displayName = 'RefinementList'

export { RefinementList, RefinementListItems }
