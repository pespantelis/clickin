'use server'

import { revalidatePath } from 'next/cache'

import {
  updateLinkSettingsSchema,
  type UpdateLinkSettingsInput,
} from '@/app/(shared)/settings/links/types'
import routes from '@/app/routes'
import { qUpdateUserLinks } from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'

export async function updateLinkSettingsAction(input: UpdateLinkSettingsInput) {
  try {
    const { user } = await requireAuth()
    const validatedInput = updateLinkSettingsSchema.parse(input)

    await qUpdateUserLinks(user.id, validatedInput.links)
    revalidatePath(routes.linksSettings)
  } catch (error) {
    console.error('Update link settings error:', error)
    throw new Error('Failed to update link settings')
  }
}
