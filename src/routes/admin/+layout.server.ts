import { requireAdmin } from '$lib/server/admin';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async (event) => {
	// This will protect all admin routes
	requireAdmin(event);

	return {
		user: event.locals.user
	};
};
