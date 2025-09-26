'use server'

import fs from 'node:fs/promises'
import path from 'node:path'

import {
  createShotReportSchema,
  deleteShotSchema,
  type CreateShotReportInput,
  type DeleteShotInput,
} from '@/app/(shared)/shots/[id]/types'
import {
  qCheckShotOwnership,
  qDeleteShot,
  qGetShotById,
  qGetUserSampleShots,
  qGetUserTotalShots,
} from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'
import { meilisearch, type MSPhotographer } from '@/lib/meilisearch-server'
import { simulateDelay } from '@/lib/utils'

export async function reportShotAction(input: CreateShotReportInput) {
  await requireAuth()
  const validatedInput = createShotReportSchema.parse(input)

  console.log('reportShotAction', validatedInput)

  await simulateDelay()
}

export async function deleteShotAction(input: DeleteShotInput) {
  try {
    const { user } = await requireAuth()
    const validatedInput = deleteShotSchema.parse(input)

    const own = await qCheckShotOwnership(validatedInput.shotId, user.id)
    if (!own) {
      return { success: false, error: 'Forbidden' }
    }

    // Get shot data before deletion to access the file path
    const shot = await qGetShotById(validatedInput.shotId)
    if (!shot) {
      return { success: false, error: 'Shot not found' }
    }

    // Delete from Meilisearch
    await meilisearch.shots.deleteDocument(validatedInput.shotId)

    // Delete from database
    await qDeleteShot(validatedInput.shotId)

    // Delete file from storage
    try {
      const filePath = path.join(process.cwd(), 'public', shot.url)
      await fs.unlink(filePath)
    } catch (fileError) {
      console.warn('Failed to delete file from storage:', fileError)
      // Don't fail the entire operation if file deletion fails
    }

    // Update photographer in Meilisearch with new shot count and sample shots
    const [sampleShots, totalShots] = await Promise.all([
      qGetUserSampleShots(user.id),
      qGetUserTotalShots(user.id),
    ])

    const updatedPhotographer: MSPhotographer = {
      id: user.id,
      totalShots,
      sampleShots,
    }

    await meilisearch.photographers.updateDocuments([updatedPhotographer])

    return { success: true }
  } catch (error) {
    console.error('Delete shot error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete shot',
    }
  }
}
