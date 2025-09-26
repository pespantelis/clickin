'use client'

import * as React from 'react'
import { useCallback, useRef, useState } from 'react'
import { Check, ChevronsUpDown, XIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { categorizedTags, getTagLabel } from '@/lib/shot'

interface Props {
  selectedTags: string[]
  onTagsChange: (tags: string[]) => void
}

const TagSelector = ({ selectedTags, onTagsChange }: Props) => {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const removeTag = useCallback(
    (tag: string) => {
      onTagsChange(selectedTags.filter((t) => t !== tag))
    },
    [selectedTags, onTagsChange]
  )

  const toggleTag = useCallback(
    (tag: string) => {
      onTagsChange(
        selectedTags.includes(tag)
          ? selectedTags.filter((t) => t !== tag)
          : [...selectedTags, tag]
      )
    },
    [selectedTags, onTagsChange]
  )

  return (
    <div className="space-y-2">
      <span className="text-lg font-medium">Add tags</span>
      <p className="pb-1 text-sm text-muted-foreground">
        Pick 2-5 tags for your image to make it easier for others to discover.
      </p>

      <Button
        variant="outline"
        role="combobox"
        aria-expanded={open}
        className="w-full justify-between"
        onClick={() => setOpen(true)}
      >
        {(selectedTags.length === 0 && 'Select tags...') ||
          (selectedTags.length === 1 && '1 tag selected') ||
          `${selectedTags.length} tags selected`}
        <ChevronsUpDown className="shrink-0 opacity-50" />
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search tags..." ref={inputRef} />
        <div className="h-[300px]">
          <CommandEmpty>No tag found.</CommandEmpty>
          <CommandList>
            {Object.entries(categorizedTags).map(([category, tags]) => (
              <CommandGroup key={category} heading={category}>
                {Object.entries(tags).map(([value, label]) => (
                  <CommandItem
                    key={value}
                    onSelect={() => toggleTag(value)}
                    className="flex cursor-pointer items-center justify-between !py-1.5"
                  >
                    {label}
                    {selectedTags.includes(value) && (
                      <Check className="h-4 w-4 text-green-500" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </div>
      </CommandDialog>

      <ul className="flex flex-wrap">
        {selectedTags.map((tag) => (
          <li key={tag}>
            <Button
              className="group mb-2 mr-2 border"
              variant="outline"
              size="sm"
              onClick={() => removeTag(tag)}
            >
              {getTagLabel(tag)}
              <XIcon className="text-muted-foreground group-hover:text-destructive" />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TagSelector
