import { error, json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export async function POST({ locals, request }) {
	const { user } = locals;

	if (!user) {
		return error(401, 'Unauthorized');
	}

	const updates = await request.json();

	const userId = user.id;

	try {
		const [updatedUser] = await db
			.update(table.user)
			.set(updates)
			.where(eq(table.user.id, userId))
			.returning();

		return json({ user: updatedUser });
	} catch (err) {
		console.error(err);
		return error(500, 'Failed to update user profile');
	}
}
