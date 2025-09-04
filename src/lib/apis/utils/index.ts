import { API_URL } from '$lib/constants';
import type { GravatarResponse } from '$lib/types/response';

export const getGravatarUrl = async (email: string): Promise<GravatarResponse> => {
	let error = null;

	const res = await fetch(`${API_URL}/utils/gravatar?email=${email}`, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		}
	})
		.then(async (res) => {
			if (!res.ok) {
				throw await res.json();
			}
			return await res.json();
		})
		.catch((err) => {
			error = err;
			console.error(error);
			return { url: '' };
		});

	if (error) {
		throw error;
	}

	return res;
};
