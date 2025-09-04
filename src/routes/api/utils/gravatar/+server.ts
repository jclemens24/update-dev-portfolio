import crypto from 'node:crypto';
import type { RequestEvent } from '@sveltejs/kit';
import type { GravatarResponse } from '$lib/types/response';
import { error, json } from '@sveltejs/kit';

export async function GET(event: RequestEvent): Promise<GravatarResponse> {
	const email = event.url.searchParams.get('email');

	if (!email) {
		error(400, 'Email is required');
	}

	const hash = crypto.createHash('sha256').update(email).digest('hex');

	return json({ url: `https://www.gravatar.com/avatar/${hash}?d=mp` });
}
