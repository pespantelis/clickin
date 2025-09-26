'use server'

import { z } from 'zod'

import { simulateDelay } from '@/lib/utils'

const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Email is invalid'),
  message: z.string().min(1, 'Message is required'),
})

export type ContactFormInput = z.infer<typeof contactFormSchema>

export async function submitContactFormAction(input: ContactFormInput) {
  const validatedInput = contactFormSchema.parse(input)

  console.log('Contact form submission:', validatedInput)

  await simulateDelay()
}
