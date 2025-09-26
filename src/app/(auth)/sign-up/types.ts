import { z } from 'zod'

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters'),
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
})

export type SignUpInput = z.infer<typeof signUpSchema>

export interface SignUpErrors {
  email?: string[]
  password?: string[]
  username?: string[]
  name?: string[]
  general?: string[]
}
