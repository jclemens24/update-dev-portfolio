import { browser, dev } from '$app/environment';

export const APP_NAME = 'Jordans Dev Portfolio';
export const HOSTNAME = browser
	? dev
		? `${location.hostname}:${location.port}`
		: `${location.protocol}//${location.hostname}:${location.port}`
	: '';

console.log('HOSTNAME: ', HOSTNAME);

// For client-side usage
export const BASE_URL = browser ? (dev ? `http://${HOSTNAME}` : `${HOSTNAME}`) : ``;

console.log('BASE_URL: ', BASE_URL);
export const API_URL = `${BASE_URL}/api`;

console.log('API_URL: ', API_URL);

// For server-side usage (OAuth callbacks)
export const SERVER_BASE_URL = BASE_URL;

console.log('SERVER_BASE_URL: ', SERVER_BASE_URL);
