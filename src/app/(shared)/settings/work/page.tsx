import { getWorkSettings } from '@/app/(shared)/settings/work/server'
import { WorkSettings } from '@/app/(shared)/settings/work/types'
import { WorkForm } from '@/app/(shared)/settings/work/work-form'
import { Separator } from '@/components/ui/separator'

const Page = async () => {
  const data = await getWorkSettings()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Work</h3>
        <p className="text-sm text-muted-foreground">
          Configure your work preferences to attract the right projects.
        </p>
      </div>
      <Separator />
      <WorkForm settings={data as WorkSettings} />
    </div>
  )
}

export default Page
