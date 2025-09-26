'use client'

import { useMenu } from 'react-instantsearch'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { shotAttr } from '@/lib/meilisearch'
import { getTagLabel } from '@/lib/shot'

export const SelectTag = () => {
  const { items, refine } = useMenu({
    attribute: shotAttr('tags'),
    sortBy: ['count', 'name'],
    limit: 1000, // Retrieve all available tags
  })

  const filtered = items.filter((item) => item.count > 0)

  if (filtered.length === 0) {
    return null
  }

  return (
    <Select
      defaultValue="all"
      onValueChange={(value) => refine(value === 'all' ? '' : value)}
    >
      <SelectTrigger className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-56">
        <SelectGroup>
          <SelectItem value="all">All tags</SelectItem>

          {filtered.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <span>{getTagLabel(item.value)}</span>
              <span className="ml-2 text-xs text-muted-foreground">
                {item.count}
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
