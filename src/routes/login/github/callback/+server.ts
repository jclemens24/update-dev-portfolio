// routes/login/github/callback/+server.ts
import {
	generateSessionToken,
	createSession,
	setSessionTokenCookie,
	getUserFromOAuthId,
	createUserFromOAuth
} from '$lib/server/auth';
import { github } from '$lib/server/oauth';
import type { RequestEvent } from '@sveltejs/kit';
import type { OAuth2Tokens } from 'arctic';

interface GitHubUser {
	id: number;
	login: string;
	name: string;
	email: string;
	avatar_url: string;
}

export async function GET(event: RequestEvent): Promise<Response> {
	const code = event.url.searchParams.get('code');
	const state = event.url.searchParams.get('state');
	const storedState = event.cookies.get('github_oauth_state') ?? null;

	if (code === null || state === null || storedState === null) {
		return new Response('Missing code, state, or stored state', {
			status: 400
		});
	}

	if (state !== storedState) {
		return new Response('State mismatch', {
			status: 400
		});
	}

	let tokens: OAuth2Tokens;
	try {
		tokens = await github.validateAuthorizationCode(code);
	} catch (e) {
		console.error('Failed to validate authorization code:', e);
		return new Response('Invalid authorization code', {
			status: 400
		});
	}

	try {
		// Get user info from GitHub
		const githubUserResponse = await fetch('https://api.github.com/user', {
			headers: {
				Authorization: `Bearer ${tokens.accessToken()}`
			}
		});

		if (!githubUserResponse.ok) {
			return new Response('Failed to fetch GitHub user', {
				status: 500
			});
		}

		const githubUser: GitHubUser = await githubUserResponse.json();
		const githubUserId = githubUser.id;
		const githubUsername = githubUser.login;
		const name = githubUser.name || githubUsername;
		const email = githubUser.email;
		const picture = githubUser.avatar_url;

		// If no email in profile, get it from the emails endpoint
		let userEmail = email;
		if (!userEmail) {
			const emailResponse = await fetch('https://api.github.com/user/emails', {
				headers: {
					Authorization: `Bearer ${tokens.accessToken()}`
				}
			});

			if (emailResponse.ok) {
				const emails = await emailResponse.json();
				const primaryEmail = emails.find((email: any) => email.primary && email.verified);
				userEmail = primaryEmail?.email;
			}
		}

		if (!userEmail) {
			return new Response('No verified email found in GitHub account', {
				status: 400
			});
		}

		// Check if user already exists
		const existingUser = await getUserFromOAuthId(githubUserId.toString(), 'github');

		if (existingUser) {
			const sessionToken = generateSessionToken();
			const session = await createSession(sessionToken, existingUser.id);
			setSessionTokenCookie(event, sessionToken, session.expires_at);

			// Clear the OAuth state cookie
			event.cookies.delete('github_oauth_state', { path: '/' });

			return new Response(null, {
				status: 302,
				headers: {
					Location: '/'
				}
			});
		}

		// Create new user
		const user = await createUserFromOAuth(
			githubUserId.toString(),
			'github',
			userEmail,
			name,
			githubUsername,
			picture
		);

		const sessionToken = generateSessionToken();
		const session = await createSession(sessionToken, user.id);
		setSessionTokenCookie(event, sessionToken, session.expires_at);

		// Clear the OAuth state cookie
		event.cookies.delete('github_oauth_state', { path: '/' });

		return new Response(null, {
			status: 302,
			headers: {
				Location: '/'
			}
		});
	} catch (error) {
		console.error('Error during GitHub OAuth callback:', error);
		return new Response('Internal server error', {
			status: 500
		});
	}
}
