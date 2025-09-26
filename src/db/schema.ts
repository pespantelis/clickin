import { relations } from 'drizzle-orm'
import {
  boolean,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

import { Level } from '@/lib/photographer'

export const user = pgTable(
  'user',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    username: text('username').unique().notNull(),
    email: text('email').notNull().unique(),
    emailVerified: boolean('emailVerified').notNull(),
    image: text('image').notNull().default('/images/avatar.svg'),
    bio: text('bio').notNull().default(''),
    location: text('location').notNull().default(''),
    links: text('links').array().notNull().default([]),
    level: text('level').notNull().default(Level.Amateur),
    tfp: boolean('tfp').notNull().default(false),
    topics: text('topics').array().notNull().default([]),
    styles: text('styles').array().notNull().default([]),
    createdAt: timestamp('createdAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('user_email_idx').on(table.email),
    index('user_username_idx').on(table.username),
  ]
)

export const shot = pgTable(
  'shot',
  {
    id: text('id').primaryKey(),
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    url: text('url').notNull(),
    width: integer('width').notNull(),
    height: integer('height').notNull(),
    tags: text('tags').array().notNull().default([]),
    createdAt: timestamp('createdAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('shot_userId_idx').on(table.userId),
    index('shot_userId_createdAt_idx').on(table.userId, table.createdAt),
  ]
)

export const connection = pgTable(
  'connection',
  {
    senderId: text('senderId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    receiverId: text('receiverId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    status: text('status')
      .notNull()
      .default('pending')
      .$type<'pending' | 'accepted'>(),
    createdAt: timestamp('createdAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.senderId, table.receiverId] }),
    index('connection_senderId_idx').on(table.senderId),
    index('connection_receiverId_idx').on(table.receiverId),
  ]
)

// Better Auth tables
export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt', {
    withTimezone: true,
  }),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt', {
    withTimezone: true,
  }),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull(),
})

// Relations
export const userRelations = relations(user, ({ many }) => ({
  shots: many(shot),
  sentConnections: many(connection, { relationName: 'sender' }),
  receivedConnections: many(connection, { relationName: 'receiver' }),
  sessions: many(session),
  accounts: many(account),
}))

export const shotRelations = relations(shot, ({ one }) => ({
  user: one(user, {
    fields: [shot.userId],
    references: [user.id],
  }),
}))

export const connectionRelations = relations(connection, ({ one }) => ({
  sender: one(user, {
    fields: [connection.senderId],
    references: [user.id],
    relationName: 'sender',
  }),
  receiver: one(user, {
    fields: [connection.receiverId],
    references: [user.id],
    relationName: 'receiver',
  }),
}))

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}))

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}))

// Type exports
export type User = typeof user.$inferSelect
export type NewUser = typeof user.$inferInsert
export type Shot = typeof shot.$inferSelect
export type NewShot = typeof shot.$inferInsert
export type Connection = typeof connection.$inferSelect
export type NewConnection = typeof connection.$inferInsert
export type Session = typeof session.$inferSelect
export type NewSession = typeof session.$inferInsert
export type Account = typeof account.$inferSelect
export type NewAccount = typeof account.$inferInsert
export type Verification = typeof verification.$inferSelect
export type NewVerification = typeof verification.$inferInsert
