'use server'

import { auth } from '@/lib/auth'
import { meilisearch } from '@/lib/meilisearch-server'
import { Level } from '@/lib/photographer'

import { SignUpErrors, SignUpInput, signUpSchema } from './types'

export async function signUpAction(input: SignUpInput) {
  // Validate input and return errors if validation fails
  const validationResult = signUpSchema.safeParse(input)

  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error.flatten().fieldErrors as SignUpErrors,
    }
  }

  try {
    const result = await auth.api.signUpEmail({
      body: validationResult.data,
    })

    if (!result.user) {
      return {
        success: false,
        errors: { general: ['Failed to create user'] },
      }
    }

    const msPhotographer = {
      id: result.user.id,
      name: result.user.name,
      username: validationResult.data.username,
      image: result.user.image,
      level: Level.Amateur,
      totalShots: 0,
    }

    await meilisearch.photographers.addDocuments([msPhotographer])

    return {
      success: true,
    }
    // eslint-disable-next-line
  } catch (error: any) {
    if (
      error?.body?.details?.cause?.constraint_name === 'user_username_unique'
    ) {
      return {
        success: false,
        errors: {
          username: ['Username already exists'],
        },
      }
    }

    return {
      success: false,
      errors: {
        general: [error instanceof Error ? error.message : 'Sign up failed'],
      },
    }
  }
}
