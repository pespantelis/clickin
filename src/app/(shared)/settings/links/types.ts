import { z } from 'zod'

export const updateLinkSettingsSchema = z.object({
  links: z
    .array(z.string().url('Invalid URL format'))
    .max(10, 'Maximum 10 links allowed'),
})

export interface LinkSettings {
  links: string[]
}

export type UpdateLinkSettingsInput = z.infer<typeof updateLinkSettingsSchema>
