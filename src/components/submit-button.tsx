import * as React from 'react'
import { LoaderCircleIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isSubmitting: boolean
}

const SubmitButton = ({ children, isSubmitting, ...props }: Props) => (
  <Button type="submit" disabled={isSubmitting} {...props}>
    <LoaderCircleIcon
      className={cn('absolute animate-spin', {
        hidden: !isSubmitting,
      })}
    />
    <span className={cn({ 'opacity-0': isSubmitting })}>{children}</span>
  </Button>
)

export default SubmitButton
