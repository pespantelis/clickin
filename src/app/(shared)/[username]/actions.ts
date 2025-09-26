'use server'

import {
  createConnectionSchema,
  createUserReportSchema,
  sendMessageSchema,
  type CreateConnectionInput,
  type CreateUserReportInput,
  type SendMessageInput,
} from '@/app/(shared)/[username]/types'
import {
  qAcceptConnection,
  qCreateConnection,
  qDeleteConnection,
  qGetConnection,
} from '@/db/queries'
import { requireAuth } from '@/lib/auth-helpers'
import { simulateDelay } from '@/lib/utils'

export async function sendConnectionRequestAction(
  input: CreateConnectionInput
) {
  const { user } = await requireAuth()
  const validatedInput = createConnectionSchema.parse(input)

  // Check if connection already exists in either direction
  const existingConnection = await qGetConnection(
    user.id,
    validatedInput.targetUserId
  )
  if (existingConnection) {
    throw new Error('Connection already exists')
  }

  await qCreateConnection({
    senderId: user.id,
    receiverId: validatedInput.targetUserId,
    status: 'pending',
  })
}

export async function acceptConnectionRequestAction(
  input: CreateConnectionInput
) {
  const { user } = await requireAuth()
  const validatedInput = createConnectionSchema.parse(input)

  await qAcceptConnection(validatedInput.targetUserId, user.id)
}

export async function removeConnectionAction(input: CreateConnectionInput) {
  const { user } = await requireAuth()
  const validatedInput = createConnectionSchema.parse(input)

  await qDeleteConnection(user.id, validatedInput.targetUserId)
}

export async function sendMessageAction(input: SendMessageInput) {
  await requireAuth()
  const validatedInput = sendMessageSchema.parse(input)

  console.log('sendMessageAction', validatedInput)

  await simulateDelay()
}

export async function reportUserAction(input: CreateUserReportInput) {
  await requireAuth()
  const validatedInput = createUserReportSchema.parse(input)

  console.log('reportUserAction', validatedInput)

  await simulateDelay()
}
