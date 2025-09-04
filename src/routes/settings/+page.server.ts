// routes/settings/+page.server.ts
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// Redirect to login if not authenticated
	if (!locals.user) {
		return redirect(302, '/login');
	}

	return {
		user: locals.user
	};
};

export const actions: Actions = {
	updateApiKey: async ({ request, locals }) => {
		if (!locals.user) {
			return fail(401, { error: 'Not authenticated' });
		}

		const data = await request.formData();
		const apiKey = data.get('api_key') as string;

		if (!apiKey || apiKey.trim() === '') {
			return fail(400, { error: 'API key is required' });
		}

		if (!apiKey.startsWith('sk-')) {
			return fail(400, { error: 'Invalid OpenAI API key format' });
		}

		try {
			await db
				.update(table.user)
				.set({
					api_key: apiKey.trim(),
					updated_at: new Date()
				})
				.where(eq(table.user.id, locals.user.id));

			return { success: true, message: 'API key updated successfully' };
		} catch (error) {
			console.error('Error updating API key:', error);
			return fail(500, { error: 'Failed to update API key' });
		}
	},

	removeApiKey: async ({ locals }) => {
		if (!locals.user) {
			return fail(401, { error: 'Not authenticated' });
		}

		try {
			await db
				.update(table.user)
				.set({
					api_key: null,
					updated_at: new Date()
				})
				.where(eq(table.user.id, locals.user.id));

			return { success: true, message: 'API key removed successfully' };
		} catch (error) {
			console.error('Error removing API key:', error);
			return fail(500, { error: 'Failed to remove API key' });
		}
	}
};
