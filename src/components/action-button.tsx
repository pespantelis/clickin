'use client'

import { useRef, useState } from 'react'
import { CircleCheckIcon, CircleXIcon, LoaderCircleIcon } from 'lucide-react'

import { Button, type ButtonProps } from '@/components/ui/button'
import { TIMEOUTS } from '@/lib/constants'
import { captureException } from '@/lib/error'
import { cn } from '@/lib/utils'

interface ActionButtonProps
  extends Omit<
    ButtonProps,
    'onClick' | 'type' | 'onSubmit' | 'onError' | 'form'
  > {
  action: () => Promise<boolean>
  onSuccess?: () => void
  errorMessage?: string
  showSuccessIcon?: boolean
}

const ActionButton = ({
  children,
  action,
  onSuccess,
  errorMessage = 'Action failed.',
  showSuccessIcon = true,
  className,
  disabled,
  ...buttonProps
}: ActionButtonProps) => {
  const [status, setStatus] = useState<
    'idle' | 'spinning' | 'success' | 'failed'
  >('idle')
  const timerRef = useRef<NodeJS.Timeout | undefined>(undefined)

  const handleSuccess = () => {
    setStatus('success')
    onSuccess?.()
    timerRef.current = setTimeout(() => setStatus('idle'), 1500)
  }

  const handleError = (error: unknown) => {
    captureException(error)
    setStatus('failed')
    timerRef.current = setTimeout(() => setStatus('idle'), 3000)
  }

  const ensureMinimumDuration = async (startTime: number) => {
    const duration = Date.now() - startTime
    const remainingTime = Math.max(0, TIMEOUTS.MIN_ACTION_DURATION - duration)

    if (remainingTime > 0) {
      await new Promise((resolve) => setTimeout(resolve, remainingTime))
    }
  }

  const handleClick = async () => {
    clearTimeout(timerRef.current)
    setStatus('spinning')

    const startTime = Date.now()

    try {
      const result = await action()
      if (!result) {
        setStatus('idle')
        return
      }

      await ensureMinimumDuration(startTime)
      handleSuccess()
    } catch (error) {
      await ensureMinimumDuration(startTime)
      handleError(error)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <Button
        type="button"
        onClick={handleClick}
        className={cn('transition-all', className)}
        disabled={disabled || status === 'spinning'}
        {...buttonProps}
      >
        {children}
      </Button>
      <div className="relative h-5 w-full">
        <LoaderCircleIcon
          className={cn(
            'absolute h-5 w-5 animate-spin text-primary transition-all duration-700 ease-linear',
            status === 'spinning' ? 'opacity-100' : 'opacity-0'
          )}
        />
        {showSuccessIcon && (
          <CircleCheckIcon
            className={cn(
              'absolute h-5 w-5 text-green-500 transition-all duration-500 ease-in-out',
              status === 'success' ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}
        <div
          className={cn(
            'absolute flex items-center space-x-2 text-destructive transition-all duration-500 ease-in-out',
            status === 'failed' ? 'opacity-100' : 'opacity-0'
          )}
        >
          <CircleXIcon className="h-5 w-5" />
          <span className="text-xs">{errorMessage}</span>
        </div>
      </div>
    </div>
  )
}

export { ActionButton }
export type { ActionButtonProps }
