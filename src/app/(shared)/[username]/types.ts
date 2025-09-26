import { z } from 'zod'

export const createConnectionSchema = z.object({
  targetUserId: z.string().min(1, 'User ID is required'),
})

export const acceptConnectionSchema = z.object({
  connectionId: z.string().min(1, 'Connection ID is required'),
})

export const deleteConnectionSchema = z.object({
  connectionId: z.string().min(1, 'Connection ID is required'),
})

export type CreateConnectionInput = z.infer<typeof createConnectionSchema>
export type AcceptConnectionInput = z.infer<typeof acceptConnectionSchema>
export type DeleteConnectionInput = z.infer<typeof deleteConnectionSchema>

export type ConnectionStatus =
  | 'none'
  | 'pending'
  | 'accepted'
  | 'requested'
  | 'received'
  | 'connected'

export interface ConnectionMetadata {
  status: ConnectionStatus
  count: number
}

export interface PhotographerProfile {
  id: string
  username: string
  name: string
  image: string
  level: string
  tfp: boolean
  topics: string[]
  styles: string[]
  bio: string
  location: string
  links: string[]
  createdAt: string
  metadata: {
    connection: ConnectionMetadata
  }
}

// Send message functionality
export const sendMessageSchema = z.object({
  recipientId: z.string().min(1, 'Recipient ID is required'),
  subject: z
    .string()
    .min(1, 'Subject is required')
    .max(100, 'Subject too long'),
  message: z
    .string()
    .min(1, 'Message is required')
    .max(1000, 'Message too long'),
})

export type SendMessageInput = z.infer<typeof sendMessageSchema>

// User report functionality
export const createUserReportSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  reason: z.string().min(1, 'Reason is required').max(200, 'Reason too long'),
  comment: z.string().max(500, 'Comment too long'),
})

export type CreateUserReportInput = z.infer<typeof createUserReportSchema>
