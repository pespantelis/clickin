import { z } from 'zod'

import { Tag } from '@/lib/shot'

export const uploadShotSchema = z.object({
  image: z.instanceof(File, { message: 'Image file is required' }),
  tags: z
    .array(z.nativeEnum(Tag))
    .min(1, 'At least one tag is required')
    .max(20, 'Maximum 20 tags allowed'),
})
