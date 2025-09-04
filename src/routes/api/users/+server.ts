import type { RequestEvent } from './$types';
import * as auth from '$lib/server/auth';

export async function GET(event: RequestEvent): Promise<Response> {
	const sessionToken = event.cookies.get(auth.sessionCookieName);

	if (!sessionToken) {
		event.locals.user = null;
		event.locals.session = null;
		return new Response(JSON.stringify({ user: null }), { status: 200 });
	}

	const { session, user } = await auth.validateSessionToken(sessionToken);

	if (session) {
		auth.setSessionTokenCookie(event, sessionToken, session.expires_at);
	} else {
		auth.deleteSessionTokenCookie(event);
	}

	return new Response(JSON.stringify({ user: user ?? null }), { status: 200 });
}
