'use client'

import { useRouter } from 'next/navigation'
import { FieldValues, UseFormReturn } from 'react-hook-form'

import {
  ActionButton,
  type ActionButtonProps,
} from '@/components/action-button'

interface Props<T extends FieldValues = FieldValues>
  extends Omit<
    ActionButtonProps,
    'action' | 'onSuccess' | 'onError' | 'children'
  > {
  form: UseFormReturn<T>
  onSubmit: (data: T) => Promise<void>
  children?: React.ReactNode
}

const FormButton = <T extends FieldValues = FieldValues>({
  form,
  onSubmit,
  children = 'Update settings',
  errorMessage = 'Failed to update the settings.',
  ...actionButtonProps
}: Props<T>) => {
  const router = useRouter()

  const handleAction = async () => {
    const isValid = await form.trigger()
    if (!isValid) return false

    await form.handleSubmit(onSubmit)()
    return true
  }

  const handleSuccess = () => {
    router.refresh()
  }

  return (
    <ActionButton
      action={handleAction}
      onSuccess={handleSuccess}
      errorMessage={errorMessage}
      {...actionButtonProps}
    >
      {children}
    </ActionButton>
  )
}

export { FormButton }
