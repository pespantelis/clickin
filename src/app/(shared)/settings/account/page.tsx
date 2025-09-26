import { DeleteForm } from '@/app/(shared)/settings/account/delete-form'
import { EmailForm } from '@/app/(shared)/settings/account/email-form'
import { ExportForm } from '@/app/(shared)/settings/account/export-form'
import { getAccountData } from '@/app/(shared)/settings/account/server'
import { UsernameForm } from '@/app/(shared)/settings/account/username-form'
import { Separator } from '@/components/ui/separator'

const Page = async () => {
  const { username, email } = await getAccountData()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Account</h3>
        <p className="text-sm text-muted-foreground">
          Keep your account secure and maintain control over your profile.
        </p>
      </div>

      <Separator />

      <div className="space-y-8">
        <UsernameForm username={username} />
        <EmailForm email={email} />
        <ExportForm />
        <DeleteForm />
      </div>
    </div>
  )
}

export default Page
