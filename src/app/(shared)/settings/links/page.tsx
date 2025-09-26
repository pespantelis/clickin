import { LinksForm } from '@/app/(shared)/settings/links/links-form'
import { getLinkSettings } from '@/app/(shared)/settings/links/server'
import { Separator } from '@/components/ui/separator'

const Page = async () => {
  const data = await getLinkSettings()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Links</h3>
        <p className="text-sm text-muted-foreground">
          Share your online presence by adding links to your social media or
          personal site.
        </p>
      </div>
      <Separator />
      <LinksForm settings={data} />
    </div>
  )
}

export default Page
