import type { SessionUser } from '$lib/types';
import { writable } from 'svelte/store';

export const theme = writable('system'); // 'light' | 'dark' | 'system'
export const font = writable('inter');
export const animationsEnabled = writable(true);
export const reducedMotion = writable(false);
export const mobile = writable(false);
export const user = writable<null | SessionUser>(null);
