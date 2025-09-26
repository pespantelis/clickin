'use client'

import * as React from 'react'
import {
  useClearRefinements,
  type UseClearRefinementsProps,
} from 'react-instantsearch'

import { Button, ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const ClearRefinements = React.forwardRef<
  React.ElementRef<typeof Button>,
  Omit<ButtonProps, 'onClick'> & UseClearRefinementsProps
>(
  (
    {
      className,
      children,
      includedAttributes,
      excludedAttributes,
      transformItems,
      ...props
    },
    ref
  ) => {
    const { canRefine, refine } = useClearRefinements({
      includedAttributes,
      excludedAttributes,
      transformItems,
    })

    return (
      <Button
        ref={ref}
        variant="link"
        className={cn('h-auto p-0 text-sm font-normal', className, {
          hidden: !canRefine,
        })}
        onClick={refine}
        {...props}
      >
        {children || 'Clear'}
      </Button>
    )
  }
)
ClearRefinements.displayName = 'ClearRefinements'

export { ClearRefinements }
