'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { usePagination, type UsePaginationProps } from 'react-instantsearch'

import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  Pagination as PaginationRoot,
} from '@/components/ui/pagination'
import { cn } from '@/lib/utils'

const isModifierClick = (event: React.MouseEvent) => {
  const isMiddleClick = event.button === 1

  return Boolean(
    isMiddleClick ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
  )
}

type PaginationAriaLabels = {
  /**
   * The accessible label for the previous page's button.
   */
  previousPageItem?: string

  /**
   * The accessible label for the next page's button.
   */
  nextPageItem?: string

  /**
   * The accessible label for a page's button.
   */
  pageItem?: string
}

const Pagination = React.forwardRef<
  React.ElementRef<typeof PaginationRoot>,
  React.ComponentPropsWithoutRef<typeof PaginationRoot> &
    UsePaginationProps & { ariaLabels?: PaginationAriaLabels }
>(({ ariaLabels, ...props }, ref) => {
  const { totalPages, padding, ...paginationProps } = props
  const {
    pages,
    currentRefinement,
    isFirstPage,
    isLastPage,
    nbHits,
    nbPages,
    createURL,
    refine,
  } = usePagination({ totalPages, padding })

  const onClick = React.useCallback(
    (event: React.MouseEvent, page: number) => {
      if (isModifierClick(event)) {
        return
      }

      event.preventDefault()
      refine(page)
    },
    [refine]
  )

  if (nbHits === 0) {
    return null
  }

  const crPages = pages.length
  const hideLeadingDots = crPages <= 0 || pages[0] === 0
  const hideTrailingDots = crPages <= 0 || pages[crPages - 1] === nbPages - 1
  const previousPageIndex = currentRefinement - 1
  const nextPageIndex = currentRefinement + 1

  return (
    <PaginationRoot ref={ref} {...paginationProps}>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink
            aria-label={ariaLabels?.previousPageItem ?? 'Go to previous page'}
            aria-disabled={isFirstPage}
            tabIndex={isFirstPage ? -1 : undefined}
            href={createURL(previousPageIndex)}
            onClick={(event) => onClick(event, previousPageIndex)}
            size="default"
            className={cn('gap-0.5 px-2.5', {
              'text-muted-foreground': isFirstPage,
              'pointer-events-none': isFirstPage,
            })}
          >
            <ChevronLeft />
          </PaginationLink>
        </PaginationItem>

        <PaginationItem className="max-sm:hidden" hidden={hideLeadingDots}>
          <PaginationEllipsis />
        </PaginationItem>

        {pages.map((page) => (
          <PaginationItem
            key={page}
            className={cn({
              'max-sm:hidden': page !== currentRefinement,
            })}
          >
            <PaginationLink
              aria-label={`${ariaLabels?.pageItem ?? 'Page'} ${page + 1}`}
              aria-disabled={page === currentRefinement}
              tabIndex={page === currentRefinement ? -1 : undefined}
              isActive={page === currentRefinement}
              href={createURL(page)}
              onClick={(event) => onClick(event, page)}
              className={cn({
                'pointer-events-none': page === currentRefinement,
              })}
            >
              {page + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem className="max-sm:hidden" hidden={hideTrailingDots}>
          <PaginationEllipsis />
        </PaginationItem>

        <PaginationItem>
          <PaginationLink
            aria-label={ariaLabels?.nextPageItem ?? 'Go to next page'}
            aria-disabled={isLastPage}
            tabIndex={isLastPage ? -1 : undefined}
            href={createURL(nextPageIndex)}
            onClick={(event) => onClick(event, nextPageIndex)}
            size="default"
            className={cn('gap-0.5 px-2.5', {
              'text-muted-foreground': isLastPage,
              'pointer-events-none': isLastPage,
            })}
          >
            <ChevronRight />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  )
})
Pagination.displayName = 'Pagination'

export { Pagination }
