import { requireAdmin } from '$lib/server/admin';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { count, eq, desc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	// This will redirect non-admin users to home page
	requireAdmin(event);

	// Get user statistics
	const [totalUsers] = await db.select({ count: count() }).from(user);
	const [adminUsers] = await db.select({ count: count() }).from(user).where(eq(user.role, 'admin'));
	const [regularUsers] = await db
		.select({ count: count() })
		.from(user)
		.where(eq(user.role, 'user'));

	// Get recent users (last 10)
	const recentUsers = await db
		.select({
			id: user.id,
			name: user.name,
			email: user.email,
			role: user.role,
			oauth_provider: user.oauth_provider,
			created_at: user.created_at
		})
		.from(user)
		.orderBy(desc(user.created_at))
		.limit(10);

	return {
		stats: {
			total: totalUsers.count,
			admins: adminUsers.count,
			users: regularUsers.count
		},
		recentUsers,
		currentUser: event.locals.user
	};
};
