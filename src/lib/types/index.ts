export interface SessionUser {
	id: string;
	name: string;
	email: string;
	picture?: string | null;
	oauth_id?: string | null;
	username?: string | null;
	oauth_sub?: string | null;
	oauth_provider?: 'google' | 'github' | 'facebook' | null;
	api_key?: string | null;
	role: "admin" | "user"
	created_at: Date;
	updated_at: Date;
	passwordHash?: string | null;
}
