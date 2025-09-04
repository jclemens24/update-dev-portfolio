import { API_URL } from '$lib/constants';
import type { SessionUser } from '$lib/types';

export const signOut = async () => {
	let error = null;

	const res = await fetch(`${API_URL}/logout`, {
		method: 'POST'
	})
		.then(async (res) => {
			if (!res.ok) {
				throw await res.json();
			}
			const data = await res.json();
			console.log(`signOut data response: ${JSON.stringify(data)}`);
			return data;
		})
		.catch((err) => {
			console.error(`sign out error: ${err}`);
			error = err;
			return null;
		});

	if (error) {
		throw error;
	}

	return res;
};

export const getSessionUser = async (): Promise<{ user: SessionUser | null }> => {
	let error = null;

	const res = await fetch(`${API_URL}/users`, {
		method: 'GET',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json'
		}
	})
		.then(async (res) => {
			if (!res.ok) throw await res.json();
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(error);
			return null;
		});

	if (error) {
		throw error;
	}

	return res;
};

export const updateUserProfile = async (
	updates: Record<string, unknown>
): Promise<{ user: SessionUser | null }> => {
	let error = null;

	const response = await fetch(`${API_URL}/users/profile`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify(updates)
	})
		.then(async (res) => {
			if (!res.ok) throw await res.json();
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(err);
			return null;
		});

	if (error) {
		throw error;
	}

	return response;
};

export const getAPIKey = async (): Promise<{ api_key: string | null }> => {
	let error = null;

	const res = await fetch(`${API_URL}/users/api-key`, {
		method: 'GET',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json'
		}
	})
		.then(async (res) => {
			if (!res.ok) throw await res.json();
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(error);
			return null;
		});

	if (error) {
		throw error;
	}

	return res;
};

export const createAPIKey = async (): Promise<{ api_key: string | null }> => {
	let error = null;

	const res = await fetch(`${API_URL}/users/api-key`, {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json'
		}
	})
		.then(async (res) => {
			if (!res.ok) throw await res.json();
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(error);
			return null;
		});

	if (error) {
		throw error;
	}

	return res;
};

export const getGravatarUrl = async (email: string): Promise<string> => {
	let error = null;

	const res = await fetch(`${API_URL}/utils/gravatar?email=${encodeURIComponent(email)}`, {
		method: 'GET',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json'
		}
	})
		.then(async (res) => {
			if (!res.ok) throw await res.json();
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(error);
			return '';
		});

	if (error) {
		throw error;
	}

	return res.url || '';
};
