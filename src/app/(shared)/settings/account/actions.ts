'use server'

import fs from 'node:fs/promises'
import path from 'node:path'
import { headers } from 'next/headers'

import {
  changeEmailSchema,
  type ChangeEmailInput,
} from '@/app/(shared)/settings/account/types'
import { qGetUserShots } from '@/db/queries'
import { auth } from '@/lib/auth'
import { requireAuth } from '@/lib/auth-helpers'
import { meilisearch } from '@/lib/meilisearch-server'

export async function deleteAccountAction() {
  const { user } = await requireAuth()

  try {
    // Get all user's shots before deletion
    const userShots = await qGetUserShots(user.id)

    // Delete all shots from Meilisearch
    if (userShots.length > 0) {
      const shotIds = userShots.map((shot) => shot.id)
      await meilisearch.shots.deleteDocuments(shotIds)
    }

    // Delete photographer from Meilisearch
    await meilisearch.photographers.deleteDocument(user.id)

    // Delete shot files from storage
    for (const shot of userShots) {
      try {
        const filePath = path.join(process.cwd(), 'public', shot.url)
        await fs.unlink(filePath)
      } catch (fileError) {
        console.warn(`Failed to delete file ${shot.url}:`, fileError)
        // Continue with other files even if one fails
      }
    }

    // Delete user using Better Auth (this will also delete shots from database)
    await auth.api.deleteUser({
      headers: await headers(),
      body: {},
    })

    console.log(
      `Successfully deleted account for user ${user.id} with ${userShots.length} shots`
    )
  } catch (error) {
    console.error('Delete account error:', error)
    throw new Error('Failed to delete account')
  }
}

export async function exportAccountAction() {
  await requireAuth()

  console.log('exportAccountAction')

  return true
}

export async function changeEmailAction(input: ChangeEmailInput) {
  await requireAuth()

  const validationResult = changeEmailSchema.safeParse(input)

  if (!validationResult.success) {
    return {
      success: false,
      error: 'Invalid email format',
    }
  }

  try {
    await auth.api.changeEmail({
      headers: await headers(),
      body: {
        newEmail: validationResult.data.email,
      },
    })

    return {
      success: true,
    }
  } catch (error) {
    console.error('Change email error:', error)
    return {
      success: false,
      error: 'Failed to change email',
    }
  }
}
