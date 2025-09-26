import { z } from 'zod'

export const createShotReportSchema = z.object({
  shotId: z.string().uuid('Invalid shot ID'),
  reason: z.string().min(1, 'Reason is required').max(200, 'Reason too long'),
  comment: z.string().max(500, 'Comment too long'),
})

export const deleteShotSchema = z.object({
  shotId: z.string().uuid('Invalid shot ID'),
})

export type CreateShotReportInput = z.infer<typeof createShotReportSchema>
export type DeleteShotInput = z.infer<typeof deleteShotSchema>

export interface ShotData {
  id: string
  url: string
  width: number
  height: number
  tags: string[]
  user: {
    id: string
    username: string
    name: string
    image: string
  }
  more: Array<{
    id: string
    url: string
    width: number
    height: number
    tags: string[]
    user: {
      username: string
      name: string
      image: string
    }
  }>
}
