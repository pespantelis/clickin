import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

import * as schema from '@/db/schema'
import { env } from '@/lib/env'

// Create the postgres client
const client = postgres(env.DATABASE_URL)

// Create the drizzle instance
export const db = drizzle(client, { schema })

// Export schema for convenience
export * from './schema'
