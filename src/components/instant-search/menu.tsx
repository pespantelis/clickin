'use client'

import * as React from 'react'
import { type MenuRenderState } from 'instantsearch.js/es/connectors/menu/connectMenu'
import { useMenu, type UseMenuProps } from 'react-instantsearch'

import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'

export const MenuContext = React.createContext<MenuRenderState | undefined>(
  undefined
)

const useMenuContext = () => {
  const context = React.useContext(MenuContext)
  if (context === undefined) {
    throw new Error('useMenuContext must be used within a MenuProvider')
  }

  return context
}

const MenuItems = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'ul'>
>(({ className, ...props }, ref) => {
  const { items, refine } = useMenuContext()

  return (
    <ul ref={ref} className={cn('space-y-2', className)} {...props}>
      <RadioGroup onValueChange={refine} value="">
        {items.map((item) => (
          <li key={item.label}>
            <Label className="flex items-center space-x-2">
              <RadioGroupItem
                checked={item.isRefined}
                disabled={item.count === 0}
                value={item.value}
                onClick={(event) => {
                  if (item.isRefined) {
                    event.preventDefault()
                    refine('')
                  }
                }}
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
      </RadioGroup>
    </ul>
  )
})
MenuItems.displayName = 'MenuItems'

type MenuProps = UseMenuProps & {
  children: React.ReactNode
}

const Menu = ({ children, ...props }: MenuProps) => {
  const state = useMenu(props)

  return <MenuContext.Provider value={state}>{children}</MenuContext.Provider>
}
Menu.displayName = 'Menu'

export { Menu, MenuItems }
