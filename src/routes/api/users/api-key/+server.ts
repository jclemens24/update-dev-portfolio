import { json } from '@sveltejs/kit';
import type { RequestEvent } from './$types';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { generateSessionToken } from '$lib/server/auth';

export async function GET(event: RequestEvent) {
	// Check if user is authenticated through the hook
	if (!event.locals.user || !event.locals.session) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const userId = event.locals.user.id;

	// First check if we already have the API key from the session user
	if (event.locals.user.api_key) {
		return json({ api_key: event.locals.user.api_key });
	}

	// If not in session, fetch from database
	try {
		const dbUser = await db
			.select({ api_key: user.api_key })
			.from(user)
			.where(eq(user.id, userId))
			.limit(1);

		if (!dbUser.length) {
			return json({ error: 'User not found' }, { status: 404 });
		}

		return json({ api_key: dbUser[0].api_key });
	} catch (error) {
		console.error('Error fetching API key:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
}

export async function POST(event: RequestEvent) {
	// Check if user is authenticated through the hook
	if (!event.locals.user || !event.locals.session) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const userId = event.locals.user.id;

	try {
		// Generate a new API key
		const newApiKey = generateSessionToken();

		// Update the user's API key in the database
		await db
			.update(user)
			.set({
				api_key: newApiKey,
				updated_at: new Date()
			})
			.where(eq(user.id, userId));

		return json({ api_key: newApiKey });
	} catch (error) {
		console.error('Error creating API key:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
}
