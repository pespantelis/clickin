'use client'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useDeleteAccountDialog } from '@/hooks/use-delete-account-dialog'

const DeleteForm = () => {
  const openDeleteAccountDialog = useDeleteAccountDialog()

  return (
    <div className="space-y-2">
      <Label>Delete your account</Label>
      <p className="text-sm text-muted-foreground">
        Deleting your account will permanently remove all your data from our
        platform. This action is irreversible and should be considered
        carefully.
      </p>
      <Button variant="destructive" size="sm" onClick={openDeleteAccountDialog}>
        Delete account
      </Button>
    </div>
  )
}

export { DeleteForm }
