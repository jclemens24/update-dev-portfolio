import {
	generateSessionToken,
	createSession,
	setSessionTokenCookie,
	getUserFromOAuthId,
	createUserFromOAuth
} from '$lib/server/auth';
import { google } from '$lib/server/oauth';
import { decodeIdToken } from 'arctic';

import type { RequestEvent } from '@sveltejs/kit';
import type { OAuth2Tokens } from 'arctic';

export async function GET(event: RequestEvent): Promise<Response> {
	const code = event.url.searchParams.get('code');
	const state = event.url.searchParams.get('state');
	const storedState = event.cookies.get('google_oauth_state') ?? null;
	const codeVerifier = event.cookies.get('google_code_verifier') ?? null;

	if (code === null || state === null || storedState === null || codeVerifier === null) {
		return new Response(null, {
			status: 400,
			statusText: 'Missing code, state, stored state, or code verifier'
		});
	}

	if (state !== storedState) {
		return new Response(null, {
			status: 400,
			statusText: 'State mismatch'
		});
	}

	let tokens: OAuth2Tokens;

	try {
		tokens = await google.validateAuthorizationCode(code, codeVerifier);
	} catch (err) {
		return new Response(null, {
			status: 400,
			statusText: 'Invalid authorization code'
		});
	}

	const claims = decodeIdToken(tokens.idToken()) as Record<string, unknown>;
	const googleUserId = claims.sub as string;
	const name = claims.name as string;
	const email = claims.email as string;
	const picture = claims.picture as string;

	// Check if user already exists
	const existingUser = await getUserFromOAuthId(googleUserId, 'google');

	if (existingUser) {
		const sessionToken = generateSessionToken();
		const session = await createSession(sessionToken, existingUser.id);
		setSessionTokenCookie(event, sessionToken, session.expires_at);

		return new Response(null, {
			status: 302,
			headers: {
				Location: '/'
			}
		});
	}

	// Create new user
	const user = await createUserFromOAuth(
		googleUserId,
		'google',
		email,
		name,
		undefined, // Google doesn't have a username concept
		picture
	);

	const sessionToken = generateSessionToken();
	const session = await createSession(sessionToken, user.id);
	setSessionTokenCookie(event, sessionToken, session.expires_at);

	return new Response(null, {
		status: 302,
		headers: {
			Location: '/'
		}
	});
}
