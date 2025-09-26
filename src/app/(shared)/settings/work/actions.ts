'use server'

import { revalidatePath } from 'next/cache'

import {
  updateWorkSettingsSchema,
  type UpdateWorkSettingsInput,
} from '@/app/(shared)/settings/work/types'
import routes from '@/app/routes'
import { qUpdateUserWorkSettings } from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'
import { meilisearch, type MSPhotographer } from '@/lib/meilisearch-server'

export async function updateWorkSettingsAction(input: UpdateWorkSettingsInput) {
  try {
    const { user } = await requireAuth()
    const validatedInput = updateWorkSettingsSchema.parse(input)

    await qUpdateUserWorkSettings(user.id, {
      level: validatedInput.level,
      tfp: validatedInput.tfp,
      topics: validatedInput.topics,
      styles: validatedInput.styles,
    })

    const msPhotographer: MSPhotographer = {
      id: user.id,
      level: validatedInput.level,
      tfp: validatedInput.tfp,
      topics: validatedInput.topics,
      styles: validatedInput.styles,
    }

    await meilisearch.photographers.updateDocuments([msPhotographer])

    revalidatePath(routes.workSettings)
  } catch (error) {
    console.error('Update work settings error:', error)
    throw new Error('Failed to update work settings')
  }
}
