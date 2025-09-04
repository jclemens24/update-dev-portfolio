<script lang="ts">
	import type { PageData } from './$types';
	import { horizontalTableScroll, scrollArea } from '$lib/utils/scroll';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Admin Dashboard</title>
</svelte:head>

<div class="h-full">
	<div class="container mx-auto px-4 py-8">
		<div class="mb-8">
			<h1 class="mb-2 text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
			<p class="text-gray-600 dark:text-gray-400">
				Welcome, {data.currentUser?.name} - You have admin access to manage users and system settings.
			</p>
		</div>

		<!-- Statistics Cards -->
		<div class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
				<div class="flex items-center">
					<div class="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
						<svg
							class="h-6 w-6 text-blue-600 dark:text-blue-300"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
							></path>
						</svg>
					</div>
					<div class="ml-4">
						<h2 class="text-lg font-semibold text-gray-900 dark:text-white">Total Users</h2>
						<p class="text-3xl font-bold text-blue-600 dark:text-blue-400">{data.stats.total}</p>
					</div>
				</div>
			</div>

			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
				<div class="flex items-center">
					<div class="rounded-full bg-green-100 p-3 dark:bg-green-900">
						<svg
							class="h-6 w-6 text-green-600 dark:text-green-300"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
							></path>
						</svg>
					</div>
					<div class="ml-4">
						<h2 class="text-lg font-semibold text-gray-900 dark:text-white">Admin Users</h2>
						<p class="text-3xl font-bold text-green-600 dark:text-green-400">{data.stats.admins}</p>
					</div>
				</div>
			</div>

			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
				<div class="flex items-center">
					<div class="rounded-full bg-purple-100 p-3 dark:bg-purple-900">
						<svg
							class="h-6 w-6 text-purple-600 dark:text-purple-300"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
							></path>
						</svg>
					</div>
					<div class="ml-4">
						<h2 class="text-lg font-semibold text-gray-900 dark:text-white">Regular Users</h2>
						<p class="text-3xl font-bold text-purple-600 dark:text-purple-400">
							{data.stats.users}
						</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Recent Users Table -->
		<div class="rounded-lg bg-white shadow-md dark:bg-gray-800">
			<div class="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
				<h2 class="text-xl font-semibold text-gray-900 dark:text-white">Recent Users</h2>
			</div>
			<div
				class="table-scroll-container overflow-x-auto"
				use:horizontalTableScroll={{ speed: 0.5, preventDefault: true }}
			>
				<table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
					<thead class="bg-gray-50 dark:bg-gray-900">
						<tr>
							<th
								class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
								>Name</th
							>
							<th
								class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
								>Email</th
							>
							<th
								class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
								>Role</th
							>
							<th
								class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
								>Provider</th
							>
							<th
								class="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
								>Joined</th
							>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
						{#each data.recentUsers as user}
							<tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm text-gray-600 dark:text-gray-400">{user.email}</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<span
										class="inline-flex rounded-full px-2 py-1 text-xs font-semibold
									{user.role === 'admin'
											? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
											: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}"
									>
										{user.role}
									</span>
								</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm text-gray-600 capitalize dark:text-gray-400">
										{user.oauth_provider || 'N/A'}
									</div>
								</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<div class="text-sm text-gray-600 dark:text-gray-400">
										{new Date(user.created_at).toLocaleDateString()}
									</div>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>

		<!-- Admin Actions -->
		<div class="mt-8 rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
			<h2 class="mb-4 text-xl font-semibold text-gray-900 dark:text-white">Admin Actions</h2>
			<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				<button
					class="rounded-lg border border-gray-300 p-4 text-left hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
				>
					<h3 class="font-medium text-gray-900 dark:text-white">Manage Users</h3>
					<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
						View, edit, or remove user accounts
					</p>
				</button>

				<button
					class="rounded-lg border border-gray-300 p-4 text-left hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
				>
					<h3 class="font-medium text-gray-900 dark:text-white">System Settings</h3>
					<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
						Configure application settings
					</p>
				</button>

				<button
					class="rounded-lg border border-gray-300 p-4 text-left hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
				>
					<h3 class="font-medium text-gray-900 dark:text-white">View Logs</h3>
					<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
						Check system and user activity logs
					</p>
				</button>
			</div>
		</div>
	</div>
</div>
