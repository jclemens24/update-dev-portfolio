import { SERVER_BASE_URL } from '$lib/constants';
import { GitHub, Google } from 'arctic';
import {
	GITHUB_CLIENT_ID,
	GITHUB_CLIENT_SECRET,
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET
} from '$env/static/private';

const GITHUB_CALLBACK_URL = `${SERVER_BASE_URL}/login/github/callback`;
const GOOGLE_CALLBACK_URL = `${SERVER_BASE_URL}/login/google/callback`;

export const github = new GitHub(GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_CALLBACK_URL);
export const google = new Google(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL);
