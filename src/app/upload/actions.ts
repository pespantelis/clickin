'use server'

import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

import { uploadShotSchema } from '@/app/upload/types'
import {
  qCreateShot,
  qGetUserSampleShots,
  qGetUserTotalShots,
} from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'
import {
  meilisearch,
  type MSPhotographer,
  type MSShot,
} from '@/lib/meilisearch-server'

export async function uploadShotAction(formData: FormData) {
  const { user } = await requireAuth()

  // Extract data from FormData
  const image = formData.get('image') as File
  const tagsString = formData.get('tags') as string

  if (!image) {
    throw new Error('Image file is required')
  }

  if (!tagsString) {
    throw new Error('Tags are required')
  }

  let tags: string[]
  try {
    tags = JSON.parse(tagsString)
  } catch {
    throw new Error('Invalid tags format')
  }

  const validatedInput = uploadShotSchema.parse({ image, tags })

  const id = crypto.randomUUID()
  const fileExt = validatedInput.image.type === 'image/png' ? 'png' : 'jpg'
  const fileName = `${id}.${fileExt}`
  const publicDir = path.join(process.cwd(), 'public', 'shots')
  const filePath = path.join(publicDir, fileName)

  await fs.mkdir(publicDir, { recursive: true })
  const arrayBuffer = await validatedInput.image.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  // Calculate image dimensions using sharp
  const metadata = await sharp(buffer).metadata()
  const width = metadata.width
  const height = metadata.height

  if (!width || !height) {
    throw new Error('Could not determine image dimensions')
  }

  await fs.writeFile(filePath, buffer)

  const url = `/shots/${fileName}`

  const shot = await qCreateShot({
    id,
    userId: user.id,
    url,
    width,
    height,
    tags: validatedInput.tags,
  })

  // Index shot in Meilisearch
  const msShot: MSShot = {
    id: shot.id,
    userId: shot.userId,
    username: user.username,
    image: user.image,
    url: url,
    createdAt: Math.floor(shot.createdAt.getTime() / 1000),
    tags: shot.tags,
  }

  await meilisearch.shots.addDocuments([msShot])

  // Update photographer in Meilisearch with shot count and sample shots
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
  return { id }
}
