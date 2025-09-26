'use client'

import * as React from 'react'
import {
  useToggleRefinement,
  type UseToggleRefinementProps,
} from 'react-instantsearch'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

type ToggleRefinementProps = UseToggleRefinementProps & {
  children?: React.ReactNode
}

const ToggleRefinement = ({ children, ...props }: ToggleRefinementProps) => {
  const { refine, value } = useToggleRefinement(props)
  const count = value.onFacetValue.count ?? 0

  return (
    <Label className="flex items-center space-x-2">
      <Checkbox
        checked={value.isRefined}
        disabled={count === 0}
        onCheckedChange={(checked) => refine({ isRefined: !checked })}
      />
      <div className="space-x-1">
        <span>{children || value.name}</span>
        <small className="font-light text-muted-foreground">({count})</small>
      </div>
    </Label>
  )
}
ToggleRefinement.displayName = 'ToggleRefinement'

export { ToggleRefinement }
