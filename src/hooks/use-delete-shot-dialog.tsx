'use client'

import { ComponentPropsWithoutRef, ElementRef, forwardRef } from 'react'
import { useRouter } from 'nextjs-toploader/app'
import { useInstantSearch } from 'react-instantsearch'
import { toast } from 'sonner'

import { deleteShotAction } from '@/app/(shared)/shots/actions'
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
import { captureException } from '@/lib/error'

const DeleteShotDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent> & {
    shotId: string
    redirectUrl?: string
  }
>(({ shotId, redirectUrl, ...props }, ref) => {
  const router = useRouter()
  const { refresh } = useInstantSearch()

  const onDelete = () => {
    const promise = deleteShotAction({ shotId })

    toast.promise(promise, {
      loading: 'Deleting...',
      success: () => {
        refresh()
        if (redirectUrl) {
          router.push(redirectUrl)
        }
        return 'Your image deleted successfully!'
      },
      error: (error) => {
        captureException(error)
        return 'Failed to delete the shot.'
      },
    })
  }

  return (
    <AlertDialogContent ref={ref} className="max-w-sm" {...props}>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete shot</AlertDialogTitle>
        <AlertDialogDescription>
          Are you sure you want to delete this shot?
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction
          onClick={onDelete}
          className={buttonVariants({ variant: 'destructive' })}
        >
          Delete
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
})
DeleteShotDialog.displayName = 'DeleteShotDialog'

export const useDeleteShotDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return (id: string, url?: string) =>
    openDialog(<DeleteShotDialog shotId={id} redirectUrl={url} />)
}
