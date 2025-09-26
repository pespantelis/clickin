'use client'

import { ComponentPropsWithoutRef, ElementRef, forwardRef } from 'react'
import { toast } from 'sonner'

import { deleteAccountAction } from '@/app/(shared)/settings/account/actions'
import { useGlobalAlertDialog } from '@/components/global-alert-dialog'
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { buttonVariants } from '@/components/ui/button'
import { useSession } from '@/lib/auth-client'
import { captureException } from '@/lib/error'

const DeleteAccountDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent>
>((props, ref) => {
  const { data: session } = useSession()

  const onDelete = () => {
    if (!session?.user?.id) return null

    const promise = deleteAccountAction()

    toast.promise(promise, {
      loading: 'Deleting...',
      success: 'Your account has been deleted.',
      error: (error) => {
        captureException(error)
        return 'An error occurred while deleting your account.'
      },
    })
  }

  return (
    <AlertDialogContent ref={ref} {...props}>
      <AlertDialogHeader>
        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
        <AlertDialogDescription>
          Deleting your account will permanently delete all your data from our
          platform. This action cannot be undone, and you will lose access to
          all your content.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction
          onClick={onDelete}
          className={buttonVariants({ variant: 'destructive' })}
        >
          Continue
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
})
DeleteAccountDialog.displayName = 'DeleteAccountDialog'

export const useDeleteAccountDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return () => openDialog(<DeleteAccountDialog />)
}
