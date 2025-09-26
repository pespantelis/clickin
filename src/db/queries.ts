import { and, count, desc, eq, exists, or, sql } from 'drizzle-orm'

import { Level, Style, Topic } from '@/lib/photographer'

import { connection, db, shot, user } from './drizzle'

export async function qGetUser(id: string) {
  const result = await db.select().from(user).where(eq(user.id, id)).limit(1)
  return result[0] || null
}

export async function qGetUserByUsername(username: string) {
  const result = await db
    .select()
    .from(user)
    .where(eq(user.username, username))
    .limit(1)
  return result[0] || null
}

export async function qListUsers() {
  return await db
    .select({
      username: user.username,
      image: user.image,
      name: user.name,
    })
    .from(user)
    .where(exists(db.select().from(shot).where(eq(shot.userId, user.id))))
    .orderBy(sql`RANDOM()`)
    .limit(10)
}

export async function qUpdateUserImage(id: string, image: string) {
  return await db
    .update(user)
    .set({ image, updatedAt: new Date() })
    .where(eq(user.id, id))
}

export async function qUpdateUserSettings(
  id: string,
  data: {
    name: string
    bio: string
    location: string
  }
) {
  return await db
    .update(user)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(user.id, id))
}

export async function qUpdateUserWorkSettings(
  id: string,
  data: {
    level: Level
    tfp: boolean
    topics: Topic[]
    styles: Style[]
  }
) {
  return await db
    .update(user)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(user.id, id))
}

export async function qUpdateUserLinks(id: string, links: string[]) {
  return await db
    .update(user)
    .set({ links, updatedAt: new Date() })
    .where(eq(user.id, id))
}

// Shot queries
export async function qCreateShot(data: {
  id: string
  userId: string
  url: string
  width: number
  height: number
  tags: string[]
}): Promise<typeof shot.$inferSelect> {
  const result = await db.insert(shot).values(data).returning()
  return result[0]
}

export async function qGetShotWithUser(shotId: string) {
  const result = await db
    .select({
      id: shot.id,
      userId: shot.userId,
      url: shot.url,
      width: shot.width,
      height: shot.height,
      tags: shot.tags,
      createdAt: shot.createdAt,
      updatedAt: shot.updatedAt,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        image: user.image,
      },
    })
    .from(shot)
    .innerJoin(user, eq(shot.userId, user.id))
    .where(eq(shot.id, shotId))
    .limit(1)

  return result[0] || null
}

export async function qListShots(limit: number = 20, offset: number = 0) {
  return await db
    .select({
      id: shot.id,
      userId: shot.userId,
      url: shot.url,
      width: shot.width,
      height: shot.height,
      tags: shot.tags,
      createdAt: shot.createdAt,
      updatedAt: shot.updatedAt,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        image: user.image,
      },
    })
    .from(shot)
    .innerJoin(user, eq(shot.userId, user.id))
    .orderBy(sql`RANDOM()`)
    .limit(limit)
    .offset(offset)
}

export async function qDeleteShot(id: string) {
  return await db.delete(shot).where(eq(shot.id, id))
}

export async function qCheckShotOwnership(shotId: string, userId: string) {
  const result = await db
    .select({
      exists: sql<boolean>`EXISTS (SELECT 1 FROM ${shot} WHERE ${shot.id} = ${shotId} AND ${shot.userId} = ${userId})`,
    })
    .from(shot)
  return result[0]?.exists || false
}

// Connection queries
export async function qCreateConnection(data: {
  senderId: string
  receiverId: string
  status: 'pending' | 'accepted'
}) {
  return await db.insert(connection).values(data)
}

export async function qGetConnection(userId: string, viewerId: string) {
  const result = await db
    .select()
    .from(connection)
    .where(
      or(
        and(
          eq(connection.senderId, userId),
          eq(connection.receiverId, viewerId)
        ),
        and(
          eq(connection.senderId, viewerId),
          eq(connection.receiverId, userId)
        )
      )
    )
    .limit(1)
  return result[0] || null
}

export async function qDeleteConnection(userId: string, viewerId: string) {
  return await db
    .delete(connection)
    .where(
      or(
        and(
          eq(connection.senderId, userId),
          eq(connection.receiverId, viewerId)
        ),
        and(
          eq(connection.senderId, viewerId),
          eq(connection.receiverId, userId)
        )
      )
    )
}

export async function qCountShotsAndUsers() {
  const [shotsResult, usersResult] = await Promise.all([
    db.select({ count: count() }).from(shot),
    db.select({ count: count() }).from(user),
  ])

  return {
    shotsCount: shotsResult[0]?.count || 0,
    usersCount: usersResult[0]?.count || 0,
  }
}

export async function qGetMoreShots(
  userId: string,
  excludeId: string,
  limit: number = 4
) {
  return await db
    .select({
      id: shot.id,
      userId: shot.userId,
      url: shot.url,
      width: shot.width,
      height: shot.height,
      tags: shot.tags,
      createdAt: shot.createdAt,
      updatedAt: shot.updatedAt,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        image: user.image,
      },
    })
    .from(shot)
    .innerJoin(user, eq(shot.userId, user.id))
    .where(and(sql`${shot.id} != ${excludeId}`, eq(shot.userId, userId)))
    .orderBy(desc(shot.createdAt))
    .limit(limit)
}

export async function qAcceptConnection(userId: string, viewerId: string) {
  return await db
    .update(connection)
    .set({ status: 'accepted', updatedAt: new Date() })
    .where(
      or(
        and(
          eq(connection.senderId, userId),
          eq(connection.receiverId, viewerId)
        ),
        and(
          eq(connection.senderId, viewerId),
          eq(connection.receiverId, userId)
        )
      )
    )
}

export async function qGetConnectionsCount(userId: string) {
  const result = await db
    .select({ count: count() })
    .from(connection)
    .where(
      and(eq(connection.receiverId, userId), eq(connection.status, 'accepted'))
    )

  return result[0]?.count || 0
}

export async function qGetUserSampleShots(userId: string) {
  return await db
    .select({ url: shot.url })
    .from(shot)
    .where(eq(shot.userId, userId))
    .orderBy(shot.createdAt)
    .limit(4)
    .then((shots) => shots.map((shot) => shot.url))
}

export async function qGetUserTotalShots(userId: string) {
  const result = await db
    .select({ count: count() })
    .from(shot)
    .where(eq(shot.userId, userId))

  return result[0]?.count || 0
}

export async function qGetShotById(shotId: string) {
  const result = await db
    .select()
    .from(shot)
    .where(eq(shot.id, shotId))
    .limit(1)

  return result[0] || null
}

export async function qGetUserShots(userId: string) {
  return await db.select().from(shot).where(eq(shot.userId, userId))
}
