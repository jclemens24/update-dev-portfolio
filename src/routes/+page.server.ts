// routes/+page.server.ts
import type { SessionUser } from '$lib/types';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// const dbUser = await db.query.user.findFirst({ where: eq(table.user.id, locals.user?.id ?? '') });
	const user: SessionUser | undefined = db
		.select()
		.from(table.user)
		.where(eq(table.user.id, locals.user?.id ?? ''))
		.limit(1)
		.get();

	return {
		user,
		session: locals.session
	};
};
