// routes/chat/+page.server.ts
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// Redirect to login if not authenticated
	if (!locals.user) {
		return redirect(302, '/login');
	}

	// Check if user has API key
	const hasApiKey = locals.user.api_key !== null && locals.user.api_key !== undefined;

	return {
		user: locals.user,
		hasApiKey
	};
};
