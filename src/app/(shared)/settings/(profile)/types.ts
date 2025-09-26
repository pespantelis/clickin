import { z } from 'zod'

export const updateProfileSettingsSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  bio: z.string().max(500, 'Bio must be less than 500 characters'),
  location: z.string().max(100, 'Location must be less than 100 characters'),
})

export interface ProfileSettings {
  name: string
  bio: string
  location: string
  image: string
}

export type UpdateProfileSettingsInput = z.infer<
  typeof updateProfileSettingsSchema
>
