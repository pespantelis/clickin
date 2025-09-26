import { redirect } from 'next/navigation'

import routes from '@/app/routes'
import UploadPage from '@/app/upload/upload-page'
import { getServerSession } from '@/lib/auth-helpers'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata(
  'Upload Photos',
  'Share your best shots with the ClickIn community. Upload and showcase your photography skills.'
)

const Page = async () => {
  const session = await getServerSession()

  if (!session?.user) {
    redirect(routes.signIn)
  }

  return <UploadPage />
}

export default Page
