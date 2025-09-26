import { faker } from '@faker-js/faker'
import { eq } from 'drizzle-orm'

import { db } from '@/db/drizzle'
import { qGetUserSampleShots, qGetUserTotalShots } from '@/db/queries'
import { shot, user, User } from '@/db/schema'
import { auth } from '@/lib/auth'
import { meilisearch, MSPhotographer, MSShot } from '@/lib/meilisearch-server'
import { Level, Style, Topic } from '@/lib/photographer'
import { Tag } from '@/lib/shot'

interface SeedShot {
  id: string
  userId: string
  url: string
  width: number
  height: number
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

// Set a seed for consistent results
faker.seed(12345)

const LEVEL_VALUES = Object.values(Level)
const TOPIC_VALUES = Object.values(Topic)
const STYLE_VALUES = Object.values(Style)
const TAG_VALUES = Object.values(Tag)

function generateUserData(index: number) {
  const firstName = faker.person.firstName()
  const lastName = faker.person.lastName()
  const name = `${firstName} ${lastName}`
  const username = faker.internet.username({ firstName, lastName })
  const email = faker.internet.email({ firstName, lastName })
  const password = 'Password123!' // Simple password for seed data

  return {
    name,
    username,
    email,
    password,
    image: 'https://i.pravatar.cc/300?img=' + ((index % 70) + 1),
    bio: faker.helpers.arrayElement([
      faker.helpers.fake(
        'Passionate {{word.adjective}} photographer capturing {{word.noun}} moments'
      ),
      faker.helpers.fake(
        '{{word.adjective}} visual storyteller exploring {{word.noun}} through my lens'
      ),
      faker.helpers.fake(
        'Professional photographer specializing in {{word.noun}} and {{word.noun}}'
      ),
      faker.helpers.fake(
        '{{word.adjective}} artist documenting {{word.noun}} in everyday life'
      ),
      faker.helpers.fake(
        'Creative photographer with a love for {{word.noun}} and {{word.noun}}'
      ),
    ]),
    location: faker.location.city() + ', ' + faker.location.country(),
    links: faker.helpers.arrayElements(
      [faker.internet.url(), faker.internet.url(), faker.internet.url()],
      faker.number.int({ min: 0, max: 3 })
    ),
    level: faker.helpers.arrayElement(LEVEL_VALUES),
    tfp: faker.datatype.boolean(),
    topics: faker.helpers.arrayElements(
      TOPIC_VALUES,
      faker.number.int({ min: 1, max: 4 })
    ),
    styles: faker.helpers.arrayElements(
      STYLE_VALUES,
      faker.number.int({ min: 1, max: 3 })
    ),
  }
}

let shotsIndex = 0

function generateRandomShot(userId: string): SeedShot {
  // Generate realistic photography tags using the existing Tag enum
  const tags = faker.helpers.arrayElements(
    TAG_VALUES,
    faker.number.int({ min: 2, max: 5 })
  )

  // Random creation date within last 30 days
  const createdAt = faker.date.recent({ days: 30 })
  const updatedAt = faker.date.between({ from: createdAt, to: new Date() })

  const picsumId = shotsIndex++ % 1085
  const width = 1080
  const height = 720

  return {
    id: crypto.randomUUID(),
    userId,
    url: `https://picsum.photos/id/${picsumId}/${width}/${height}`,
    width,
    height,
    tags,
    createdAt,
    updatedAt,
  }
}

async function seedUsers(): Promise<void> {
  console.log('🌱 Step 1: Creating users with Better Auth...')

  // Create all users
  for (let i = 0; i < 40; i++) {
    const userData = generateUserData(i)

    try {
      console.log(`Creating user ${i + 1}/40: ${userData.email}`)
      const result = await auth.api.signUpEmail({
        body: {
          name: userData.name,
          username: userData.username,
          email: userData.email,
          password: userData.password,
        },
      })

      if (result.user) {
        // Update user in database with full profile data
        await db
          .update(user)
          .set({
            image: userData.image,
            bio: userData.bio,
            location: userData.location,
            links: userData.links,
            level: userData.level,
            tfp: userData.tfp,
            topics: userData.topics,
            styles: userData.styles,
          })
          .where(eq(user.id, result.user.id))

        console.log(`✅ Created user: ${userData.email}`)
      } else {
        console.error(`❌ Failed to create user: ${userData.email}`)
      }
    } catch (error) {
      console.error(`❌ Error creating user ${userData.email}:`, error)
    }
  }
}

async function seedShots(users: User[]) {
  console.log('📸 Step 3: Creating shots in database...')

  for (const user of users) {
    // Random number of shots per user (3-15 shots)
    const numShots = faker.number.int({ min: 2, max: 15 })

    console.log(`Creating ${numShots} shots for user: ${user.username}`)

    const userShots: SeedShot[] = Array.from({ length: numShots }, () =>
      generateRandomShot(user.id)
    )

    // Add shots to database
    try {
      await db.insert(shot).values(userShots)
      console.log(
        `✅ Added ${userShots.length} shots to database for ${user.username}`
      )
    } catch (error) {
      console.error(
        `❌ Error adding shots to database for ${user.username}:`,
        error
      )
    }
  }
}

async function seedShotsInMeilisearch(): Promise<void> {
  console.log('🔍 Step 4: Creating shots in Meilisearch...')

  try {
    // Join shots with users to get all required data
    const shotsWithUsers = await db
      .select({
        id: shot.id,
        userId: shot.userId,
        url: shot.url,
        createdAt: shot.createdAt,
        tags: shot.tags,
        username: user.username,
        image: user.image,
      })
      .from(shot)
      .innerJoin(user, eq(shot.userId, user.id))

    // Convert to MSShot format
    const msShots: MSShot[] = shotsWithUsers.map((shot) => ({
      id: shot.id,
      userId: shot.userId,
      username: shot.username,
      image: shot.image,
      url: shot.url,
      createdAt: shot.createdAt.getTime(),
      tags: shot.tags,
    }))

    await meilisearch.shots.addDocuments(msShots)
    console.log(`✅ Added ${msShots.length} shots to Meilisearch`)
  } catch (error) {
    console.error('❌ Error adding shots to Meilisearch:', error)
  }
}

async function seedPhotographersInMeilisearch(users: User[]): Promise<void> {
  console.log('👥 Step 5: Creating photographers in Meilisearch...')

  const meilisearchPhotographers: MSPhotographer[] = await Promise.all(
    users.map(async (user) => ({
      id: user.id,
      name: user.name,
      username: user.username,
      image: user.image,
      level: user.level as Level,
      location: user.location,
      tfp: user.tfp,
      totalShots: await qGetUserTotalShots(user.id),
      sampleShots: await qGetUserSampleShots(user.id),
      topics: user.topics as Topic[],
      styles: user.styles as Style[],
    }))
  )

  try {
    await meilisearch.photographers.addDocuments(meilisearchPhotographers)
    console.log(
      `✅ Created ${meilisearchPhotographers.length} photographers in Meilisearch`
    )
  } catch (error) {
    console.error('❌ Error creating photographers in Meilisearch:', error)
  }
}

async function main(): Promise<void> {
  try {
    console.log('🚀 Starting database seeding...')

    // Step 1: Create users in database
    await seedUsers()
    const users = await db.select().from(user)
    console.log(`✅ Users created successfully!`)

    // Step 2: Create shots in database
    await seedShots(users)
    console.log(`✅ Shots created successfully!`)

    // Step 3: Create shots in Meilisearch
    await seedShotsInMeilisearch()

    // Step 4: Create photographers in Meilisearch
    await seedPhotographersInMeilisearch(users)

    console.log('🎉 Seeding completed successfully!')
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

// Run the seeding
main()
  .then(() => {
    console.log('✨ Seeding script finished')
    process.exit(0)
  })
  .catch((error) => {
    console.error('💥 Seeding script failed:', error)
    process.exit(1)
  })
