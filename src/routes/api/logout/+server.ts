// routes/logout/+server.ts
import { redirect, json } from '@sveltejs/kit';
import { invalidateSession, deleteSessionTokenCookie } from '$lib/server/auth';
import type { RequestEvent } from '@sveltejs/kit';

export async function POST(event: RequestEvent): Promise<Response> {
	if (event.locals.session === null) {
		return new Response(null, {
			status: 401
		});
	}

	await invalidateSession(event.locals.session.id);
	deleteSessionTokenCookie(event);

	return json({ status: 'ok' }, { status: 200 });
}
