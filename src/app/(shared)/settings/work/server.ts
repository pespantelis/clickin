import { WorkSettings } from '@/app/(shared)/settings/work/types'
import { requireAuth } from '@/lib/auth-helpers'
import { Level, Style, Topic } from '@/lib/photographer'

export async function getWorkSettings(): Promise<WorkSettings> {
  const { user } = await requireAuth()

  return {
    level: user.level as Level,
    tfp: user.tfp,
    topics: user.topics as Topic[],
    styles: user.styles as Style[],
  }
}
