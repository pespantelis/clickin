'use server'

import fs from 'node:fs/promises'
import path from 'node:path'
import { revalidatePath } from 'next/cache'
import sharp from 'sharp'

import {
  updateProfileSettingsSchema,
  type UpdateProfileSettingsInput,
} from '@/app/(shared)/settings/(profile)/types'
import routes from '@/app/routes'
import { qUpdateUserImage, qUpdateUserSettings } from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'
import { meilisearch, type MSPhotographer } from '@/lib/meilisearch-server'

export async function updateProfileSettingsAction(
  input: UpdateProfileSettingsInput
) {
  try {
    const { user } = await requireAuth()
    const validatedInput = updateProfileSettingsSchema.parse(input)

    await qUpdateUserSettings(user.id, {
      name: validatedInput.name,
      bio: validatedInput.bio,
      location: validatedInput.location,
    })

    const msPhotographer: MSPhotographer = {
      id: user.id,
      name: validatedInput.name,
      location: validatedInput.location,
    }

    await meilisearch.photographers.updateDocuments([msPhotographer])

    revalidatePath(routes.settings)
  } catch (error) {
    console.error('Update profile settings error:', error)
    throw new Error('Failed to update profile settings')
  }
}

export async function uploadAvatarAction(formData: FormData) {
  const { session } = await requireAuth()

  const avatar = formData.get('avatar') as File
  if (!avatar) throw new Error('No avatar file provided')

  try {
    // Upload avatar
    const fileExt = avatar.type === 'image/png' ? 'png' : 'jpg'
    const fileName = `${session.user.id}.${fileExt}`
    const publicDir = path.join(process.cwd(), 'public', 'avatars')
    const filePath = path.join(publicDir, fileName)

    await fs.mkdir(publicDir, { recursive: true })

    const arrayBuffer = await avatar.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Resize and optimize avatar (200x200px, cover fit)
    const optimizedBuffer = await sharp(buffer)
      .resize(200, 200, { fit: 'cover' })
      .jpeg({ quality: 80 })
      .toBuffer()

    await fs.writeFile(filePath, optimizedBuffer)

    const image = `/avatars/${fileName}`

    await qUpdateUserImage(session.user.id, image)

    await meilisearch.photographers.updateDocuments([
      {
        id: session.user.id,
        image,
      },
    ])

    revalidatePath(routes.settings)
    return { success: true, image }
  } catch (error) {
    console.error('Avatar upload error:', error)
    throw new Error('Failed to upload avatar')
  }
}

export async function removeAvatarAction() {
  const { session } = await requireAuth()

  try {
    const publicDir = path.join(process.cwd(), 'public', 'avatars')
    const pngPath = path.join(publicDir, `${session.user.id}.png`)
    const jpgPath = path.join(publicDir, `${session.user.id}.jpg`)

    try {
      await fs.unlink(pngPath)
    } catch {
      // File doesn't exist, continue
    }

    try {
      await fs.unlink(jpgPath)
    } catch {
      // File doesn't exist, continue
    }

    await qUpdateUserImage(session.user.id, '/images/avatar.svg')

    await meilisearch.photographers.updateDocuments([
      {
        id: session.user.id,
        image: '/images/avatar.svg',
      },
    ])

    revalidatePath(routes.settings)
    return { success: true }
  } catch (error) {
    console.error('Remove avatar error:', error)
    throw new Error('Failed to remove avatar')
  }
}
