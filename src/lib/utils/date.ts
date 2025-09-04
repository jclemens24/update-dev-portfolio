/**
 * Date utility functions for working with timestamps
 */

/**
 * Convert Date object to Unix timestamp (milliseconds)
 */
export function dateToTimestamp(date: Date): number {
	return date.getTime();
}

/**
 * Convert Unix timestamp (milliseconds) to Date object
 */
export function timestampToDate(timestamp: number): Date {
	return new Date(timestamp);
}

/**
 * Get current Unix timestamp
 */
export function now(): number {
	return Date.now();
}

/**
 * Format date for display
 */
export function formatDate(date: Date | number, options?: Intl.DateTimeFormatOptions): string {
	const dateObj = typeof date === 'number' ? new Date(date) : date;
	return dateObj.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		...options
	});
}

/**
 * Format date and time for display
 */
export function formatDateTime(date: Date | number): string {
	const dateObj = typeof date === 'number' ? new Date(date) : date;
	return dateObj.toLocaleString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	});
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export function getRelativeTime(date: Date | number): string {
	const dateObj = typeof date === 'number' ? new Date(date) : date;
	const now = new Date();
	const diffMs = now.getTime() - dateObj.getTime();

	const seconds = Math.floor(diffMs / 1000);
	const minutes = Math.floor(seconds / 60);
	const hours = Math.floor(minutes / 60);
	const days = Math.floor(hours / 24);

	if (days > 0) return `${days} day${days === 1 ? '' : 's'} ago`;
	if (hours > 0) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
	if (minutes > 0) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
	return 'Just now';
}
