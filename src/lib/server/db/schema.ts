import { sqliteTable, integer, text, check, unique } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const user = sqliteTable(
	'user',
	{
		id: text('id').primaryKey(),
		name: text('name').notNull(),
		email: text('email').notNull().unique(),
		picture: text('picture'),
		oauth_id: text('oauth_id'), // Single field for GitHub/Google/Facebook ID
		username: text('username'), // GitHub username or other provider username
		oauth_sub: text('oauth_sub'),
		oauth_provider: text('oauth_provider', { enum: ['google', 'github', 'facebook'] }),
		api_key: text('api_key'),
		role: text('role', { enum: ['admin', 'user'] }).notNull().$default(() => "user"),
		created_at: integer('created_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date()),
		updated_at: integer('updated_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date()),
		passwordHash: text('password_hash') // Make this optional for OAuth users
	},
	(table) => [
		check('api_key_length_check', sql`${table.api_key} IS NULL OR LENGTH(${table.api_key}) <= 255`),
		unique().on(table.oauth_provider, table.oauth_id)
	]
);

export const session = sqliteTable('session', {
	id: text('id').primaryKey(),
	user_id: text('user_id')
		.notNull()
		.references(() => user.id),
	expires_at: integer('expires_at', { mode: 'timestamp' }).notNull()
});

export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
