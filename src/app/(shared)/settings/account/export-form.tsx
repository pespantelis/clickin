'use client'

import { useForm } from 'react-hook-form'

import { exportAccountAction } from '@/app/(shared)/settings/account/actions'
import { ActionButton } from '@/components/action-button'
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { useExportConfirmationDialog } from '@/hooks/use-export-confirmation-dialog'

const ExportForm = () => {
  const form = useForm()
  const openExportDialog = useExportConfirmationDialog()

  return (
    <Form {...form}>
      <form className="space-y-8">
        <FormField
          control={form.control}
          name="export"
          render={() => (
            <FormItem>
              <FormLabel>Export account data</FormLabel>
              <FormDescription>
                Exporting your account data allows you to download a copy of all
                the information we have for you. This includes your profile
                information, work history, interactions, and other data.
              </FormDescription>
              <FormMessage />

              <ActionButton
                variant="outline"
                size="sm"
                action={exportAccountAction}
                onSuccess={openExportDialog}
                errorMessage="Failed to process export request."
                showSuccessIcon={false}
              >
                Request export
              </ActionButton>
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

export { ExportForm }
