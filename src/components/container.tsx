import { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface Props {
  children: ReactNode
  className?: string
}

const Container = ({ children, className }: Props) => (
  <div className={cn('mx-auto w-full max-w-7xl px-6 lg:px-8', className)}>
    {children}
  </div>
)

export default Container
