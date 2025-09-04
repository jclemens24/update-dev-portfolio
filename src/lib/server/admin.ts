import { redirect } from '@sveltejs/kit';
import { isRequestFromAdmin } from './auth';
import type { RequestEvent } from '@sveltejs/kit';

/**
 * Middleware to protect admin-only routes
 * Redirects non-admin users to home page
 * @param event - The request event
 * @throws redirect if user is not admin
 */
export function requireAdmin(event: RequestEvent): void {
	if (!isRequestFromAdmin(event)) {
		throw redirect(302, '/');
	}
}

/**
 * Helper to check if current user can access admin features
 * @param event - The request event
 * @returns boolean indicating if user has admin access
 */
export function canAccessAdmin(event: RequestEvent): boolean {
	return isRequestFromAdmin(event);
}

/**
 * Get admin status and user info for admin pages
 * @param event - The request event
 * @returns object with admin status and user info
 */
export function getAdminContext(event: RequestEvent) {
	const isAdmin = isRequestFromAdmin(event);
	const user = event.locals.user;

	return {
		isAdmin,
		user,
		canAccess: isAdmin
	};
}
