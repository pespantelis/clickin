import { z } from 'zod'

import { Level, Style, Topic } from '@/lib/photographer'

export const updateWorkSettingsSchema = z.object({
  level: z.nativeEnum(Level),
  tfp: z.boolean(),
  topics: z.array(z.nativeEnum(Topic)).max(10, 'Maximum 10 topics allowed'),
  styles: z.array(z.nativeEnum(Style)).max(10, 'Maximum 10 styles allowed'),
})

export interface WorkSettings {
  level: Level
  tfp: boolean
  topics: Topic[]
  styles: Style[]
}

export type UpdateWorkSettingsInput = z.infer<typeof updateWorkSettingsSchema>
