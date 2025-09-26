import * as React from 'react'
import { SquareMinusIcon, SquarePlusIcon } from 'lucide-react'

import { MenuContext } from '@/components/instant-search/menu'
import { RefinementListContext } from '@/components/instant-search/refinement-list'
import { Button, ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type ShowMoreButtonLabels = {
  /**
   * Alternative text for the "Show more" button.
   */
  showMore?: string

  /**
   * Alternative text for the "Show less" button.
   */
  showLess?: string
}

const useShowMoreButtonContext = () => {
  const refinementListContext = React.useContext(RefinementListContext)
  const menuContext = React.useContext(MenuContext)

  const context = refinementListContext || menuContext
  if (context === undefined) {
    throw new Error(
      'useShowMoreButtonContext must be used within a RefinementListProvider or MenuProvider'
    )
  }

  return context
}

const ShowMoreButton = React.forwardRef<
  React.ElementRef<typeof Button>,
  Omit<ButtonProps, 'onClick'> & { labels?: ShowMoreButtonLabels }
>(({ className, labels, ...props }, ref) => {
  const { canToggleShowMore, isShowingMore, toggleShowMore } =
    useShowMoreButtonContext()

  return (
    canToggleShowMore && (
      <Button
        ref={ref}
        variant="link"
        className={cn('ml-6 mt-2 h-auto p-0 font-normal', className)}
        onClick={toggleShowMore}
        {...props}
      >
        {isShowingMore ? (
          <div className="flex items-center space-x-1">
            <SquareMinusIcon className="size-3" />
            <span>{labels?.showLess ?? 'Show less'}</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1">
            <SquarePlusIcon className="size-3" />
            <span>{labels?.showMore ?? 'Show more'}</span>
          </div>
        )}
      </Button>
    )
  )
})
ShowMoreButton.displayName = 'ShowMoreButton'

export { ShowMoreButton }
