'use server'

import { headers } from 'next/headers'

import { auth } from '@/lib/auth'

import { SignInErrors, SignInInput, signInSchema } from './types'

export async function signInAction(input: SignInInput) {
  // Validate input and return errors if validation fails
  const validationResult = signInSchema.safeParse(input)

  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error.flatten().fieldErrors as SignInErrors,
    }
  }

  try {
    const result = await auth.api.signInEmail({
      body: {
        rememberMe: true,
        ...validationResult.data,
      },
      headers: await headers(),
    })

    if (result.user) {
      return {
        success: true,
      }
    }

    return {
      success: false,
      errors: { general: ['Failed to sign in'] },
    }
  } catch (error: unknown) {
    return {
      success: false,
      errors: {
        general: [error instanceof Error ? error.message : 'Sign in failed'],
      },
    }
  }
}
