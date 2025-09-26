'use client'

import { ComponentPropsWithoutRef, ElementRef, forwardRef } from 'react'
import { FileInputIcon } from 'lucide-react'

import { useGlobalAlertDialog } from '@/components/global-alert-dialog'
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

const ExportConfirmationDialog = forwardRef<
  ElementRef<typeof AlertDialogContent>,
  ComponentPropsWithoutRef<typeof AlertDialogContent>
>((props, ref) => (
  <AlertDialogContent ref={ref} className="max-w-xs" {...props}>
    <AlertDialogHeader className="items-center">
      <FileInputIcon className="size-12 rounded-full bg-muted p-3 text-primary" />
      <AlertDialogTitle>Export in progress</AlertDialogTitle>
      <AlertDialogDescription className="text-center">
        We&apos;re preparing your export! We&apos;ll send you an email when
        it&apos;s finished.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel className="w-full">Close</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
))
ExportConfirmationDialog.displayName = 'ExportConfirmationDialog'

export const useExportConfirmationDialog = () => {
  const { openDialog } = useGlobalAlertDialog()

  return () => openDialog(<ExportConfirmationDialog />)
}
