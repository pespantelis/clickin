import { ProfileForm } from '@/app/(shared)/settings/(profile)/profile-form'
import { getProfileSettings } from '@/app/(shared)/settings/(profile)/server'
import { Separator } from '@/components/ui/separator'

const Page = async () => {
  const data = await getProfileSettings()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground">
          Update your personal information to showcase your identity to
          potential clients.
        </p>
      </div>
      <Separator />
      <ProfileForm settings={data} />
    </div>
  )
}

export default Page
