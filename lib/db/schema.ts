import { sql } from 'drizzle-orm'
import { doublePrecision, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const rooms = pgTable('rooms', {
  code: text('code').primaryKey(),
  status: text('status').$type<'open' | 'started'>().notNull().default('open'),
  creatorId: uuid('creator_id').notNull(),
  budget: doublePrecision('budget'),
  creatorIpHash: text('creator_ip_hash'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const participants = pgTable('participants', {
  id: uuid('id').primaryKey().defaultRandom(),
  roomCode: text('room_code').notNull(),
  token: text('token').notNull().unique(),
  name: text('name').notNull(),
  wishlistUrl: text('wishlist_url').notNull(),
  categories: text('categories')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  joinedAt: timestamp('joined_at', { withTimezone: true }).notNull().defaultNow(),
  receiverId: uuid('receiver_id'),
})

export type RoomRow = typeof rooms.$inferSelect
export type ParticipantRow = typeof participants.$inferSelect
