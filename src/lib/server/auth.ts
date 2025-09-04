import type { RequestEvent } from '@sveltejs/kit';
import { eq, and } from 'drizzle-orm';
import { sha256 } from '@oslojs/crypto/sha2';
import { encodeBase64url, encodeHexLowerCase } from '@oslojs/encoding';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';

const DAY_IN_MS = 1000 * 60 * 60 * 24;

export const sessionCookieName = 'auth-session';

// Admin configuration - Replace with your actual admin email
const ADMIN_EMAIL = 'jclemens24@hotmail.com';

export function isAdminUser(email: string): boolean {
	return email.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase().trim();
}

/**
 * Sets the user's role based on admin criteria.
 * This should be called when creating or updating a user.
 * @param email - The user's email address
 * @returns 'admin' if user should be admin, 'user' otherwise
 */
export function determineUserRole(email: string): 'admin' | 'user' {
	return isAdminUser(email) ? 'admin' : 'user';
}

/**
 * Checks if the current session user is an admin
 * @param user - The session user object
 * @returns true if user is admin, false otherwise
 */
export function isSessionUserAdmin(user: { role?: 'admin' | 'user' } | null): boolean {
	return user?.role === 'admin';
}

/**
 * Middleware helper to check if request is from admin user
 * @param event - The request event
 * @returns true if current user is admin, false otherwise
 */
export function isRequestFromAdmin(event: {
	locals: { user?: { role?: 'admin' | 'user' } | null };
}): boolean {
	return isSessionUserAdmin(event.locals.user || null);
}

export function generateSessionToken() {
	const bytes = crypto.getRandomValues(new Uint8Array(18));
	const token = encodeBase64url(bytes);
	return token;
}

export async function createSession(token: string, userId: string) {
	const sessionId = encodeHexLowerCase(sha256(new TextEncoder().encode(token)));
	const session: table.Session = {
		id: sessionId,
		user_id: userId,
		expires_at: new Date(Date.now() + DAY_IN_MS * 30)
	};
	await db.insert(table.session).values(session);
	return session;
}

export async function validateSessionToken(token: string) {
	const sessionId = encodeHexLowerCase(sha256(new TextEncoder().encode(token)));
	const [result] = await db
		.select({
			// Adjust user table here to tweak returned data
			user: {
				id: table.user.id,
				name: table.user.name,
				email: table.user.email,
				picture: table.user.picture,
				oauth_id: table.user.oauth_id,
				username: table.user.username,
				oauth_provider: table.user.oauth_provider,
				api_key: table.user.api_key,
				role: table.user.role,
				created_at: table.user.created_at,
				updated_at: table.user.updated_at
			},
			session: table.session
		})
		.from(table.session)
		.innerJoin(table.user, eq(table.session.user_id, table.user.id))
		.where(eq(table.session.id, sessionId));

	if (!result) {
		return { session: null, user: null };
	}
	const { session, user } = result;

	const sessionExpired = Date.now() >= session.expires_at.getTime();
	if (sessionExpired) {
		await db.delete(table.session).where(eq(table.session.id, session.id));
		return { session: null, user: null };
	}

	const renewSession = Date.now() >= session.expires_at.getTime() - DAY_IN_MS * 15;
	if (renewSession) {
		session.expires_at = new Date(Date.now() + DAY_IN_MS * 30);
		await db
			.update(table.session)
			.set({ expires_at: session.expires_at })
			.where(eq(table.session.id, session.id));
	}

	return { session, user };
}

export type SessionValidationResult = Awaited<ReturnType<typeof validateSessionToken>>;

export async function invalidateSession(sessionId: string) {
	await db.delete(table.session).where(eq(table.session.id, sessionId));
}

export function setSessionTokenCookie(event: RequestEvent, token: string, expiresAt: Date) {
	event.cookies.set(sessionCookieName, token, {
		expires: expiresAt,
		path: '/'
	});
}

export function deleteSessionTokenCookie(event: RequestEvent) {
	event.cookies.delete(sessionCookieName, {
		path: '/'
	});
}

// OAuth helper functions
export async function getUserFromOAuthId(
	oauthId: string,
	provider: 'google' | 'github' | 'facebook'
) {
	const [result] = await db
		.select()
		.from(table.user)
		.where(and(eq(table.user.oauth_id, oauthId), eq(table.user.oauth_provider, provider)));
	return result || null;
}

export async function createUserFromOAuth(
	oauthId: string,
	provider: 'google' | 'github' | 'facebook',
	email: string,
	name: string,
	username?: string,
	picture?: string
) {
	const userId = generateSessionToken(); // Use the same function to generate a unique ID
	const userRole = determineUserRole(email); // Automatically determine role based on email

	const [user] = await db
		.insert(table.user)
		.values({
			id: userId,
			oauth_id: oauthId,
			oauth_provider: provider,
			username,
			email,
			name,
			picture,
			role: userRole,
			oauth_sub: oauthId.toString()
		})
		.returning();
	return user;
}
