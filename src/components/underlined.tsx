import * as React from 'react'

import { cn } from '@/lib/utils'

const Underlined = ({
  children,
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    className={cn('group relative text-muted-foreground', className)}
    {...props}
  >
    <span>{children}</span>
    <span className="absolute -bottom-1 left-0 h-px w-0 rounded-full bg-muted-foreground transition-all duration-300 group-hover:w-full" />
  </a>
)

export default Underlined
