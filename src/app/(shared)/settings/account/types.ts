import { z } from 'zod'

export const changeEmailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export type ChangeEmailInput = z.infer<typeof changeEmailSchema>
