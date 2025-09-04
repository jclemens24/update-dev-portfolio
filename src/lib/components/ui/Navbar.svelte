<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { Menu, User, Settings, LogOut, Palette } from 'lucide-svelte';
	import { DropdownMenu } from 'bits-ui';
	import { enhance } from '$app/forms';
	import { signOut } from '$lib/apis/users';
	import { theme, user } from '$lib/stores';
	import Switch from '../common/Switch.svelte';
	import Dropdown from '../common/Dropdown.svelte';
	import SettingsModal from './SettingsModal.svelte';
	import ResumeChatInfo from './ResumeChatInfo.svelte';

	let showSettingsModal = $state(false);
	let showProfileDropdown = $state(false);

	// Base navigation slugs (always visible)
	let baseNavSlugs = ['about', 'contact', 'projects'];

	// Protected navigation slugs (only visible when authenticated)
	let protectedNavSlugs = ['chat'];

	let adminSlugs = ['admin'];

	let isAdmin = $derived($user && $user.role === 'admin');

	// Reactive navigation based on auth status using $derived
	let slugs = $derived(
		isAdmin
			? [...baseNavSlugs, ...protectedNavSlugs, ...adminSlugs]
			: [...baseNavSlugs, ...protectedNavSlugs]
	);

	// Apply theme immediately when in browser
	function applyTheme(themeValue: string) {
		if (!browser) {
			console.log('browser not detected....');
		}

		let actualTheme = themeValue;
		if (themeValue === 'system') {
			actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
		}

		// Store the user preference (including 'system'), not the resolved theme
		localStorage.setItem('theme', themeValue);

		// Apply the resolved theme to DOM
		document.documentElement.classList.toggle('dark', actualTheme === 'dark');
	}

	onMount(() => {
		const userTheme = localStorage.getItem('theme') || localStorage.theme;
		console.log('userTheme: ', userTheme);
		const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
			? 'dark'
			: 'light';
		console.log('systemTheme: ', systemTheme);

		// If no user preference, default to system
		const initialTheme = userTheme || systemTheme;
		console.log('Initial theme:', initialTheme);

		theme.set(initialTheme);
		applyTheme(initialTheme);
	});

	// theme.subscribe(applyTheme);

	function handleThemeChange(checked: boolean) {
		const newTheme = checked ? 'dark' : 'light';
		theme.set(newTheme);
		applyTheme(newTheme);
	}

	// Derived value to check if the current effective theme is dark
	const isDarkTheme = $derived(() => {
		if (!browser) return false;
		if ($theme === 'dark') return true;
		if ($theme === 'light') return false;
		if ($theme === 'system') {
			return window.matchMedia('(prefers-color-scheme: dark)').matches;
		}
		return false;
	});

	const handleSignOut = async () => {
		try {
			await signOut();
			user.set(null);
			goto('/login');
		} catch (error) {
			console.error('Error signing out:', error);
		}
	};
</script>

<nav class="sticky top-0 z-30 -mb-8 flex w-full items-center bg-white px-1.5 py-3 dark:bg-gray-900">
	<div class="mx-auto flex w-full max-w-full bg-transparent px-1 pt-0.5">
		<div class="flex w-full max-w-full items-center justify-between">
			<!-- Left side - Logo/Brand -->
			<div class="flex items-center space-x-8">
				<a href="/" class="group flex items-center space-x-2">
					<div
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-900 dark:bg-white"
					>
						<span class="text-sm font-bold text-white dark:text-gray-900">JC</span>
					</div>
					<span
						class="text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
					>
						Jordan Clemens
					</span>
				</a>

				<!-- Desktop Navigation Links -->
				<div class="hidden items-center space-x-8 md:flex">
					{#each slugs as slug, index (index)}
						<div class="flex items-center space-x-1">
							<a
								href={`/${slug}`}
								class="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
								aria-current={page.url.pathname === `/${slug}` ? 'page' : undefined}
							>
								{slug.charAt(0).toUpperCase() + slug.slice(1)}
							</a>
							{#if slug === 'chat'}
								<ResumeChatInfo variant="icon" size="sm" />
							{/if}
						</div>
					{/each}
				</div>
			</div>
			<!-- Right side - User Profile and mobile menu -->
			<div class="flex items-center">
				<!-- User Profile Dropdown -->
				<Dropdown bind:show={showProfileDropdown} onChange={(open) => (showProfileDropdown = open)}>
					{#snippet button()}
						<div
							class="flex cursor-pointer items-center space-x-2 rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
							role="button"
							tabindex="0"
							aria-label={'Sign in menu'}
							id="user-profile-button"
						>
							{#if $user?.picture}
								<img
									src={$user.picture ?? 'user pic'}
									alt={$user.name || 'User'}
									class="h-6 w-6 rounded-full border border-gray-200 dark:border-gray-700"
								/>
							{:else if $user}
								<div
									class="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white dark:bg-white dark:text-gray-900"
								>
									{$user.name?.charAt(0)?.toUpperCase() || 'U'}
								</div>
							{:else}
								<User class="h-5 w-5" />
							{/if}
						</div>
					{/snippet}

					{#snippet content()}
						<DropdownMenu.Content
							class="z-50 w-64 rounded-lg border border-gray-200 bg-white py-2 shadow-lg dark:border-gray-700 dark:bg-gray-800"
							sideOffset={8}
							side="bottom"
							align="end"
						>
							{#if $user}
								<!-- User Info Section -->
								<div class="border-b border-gray-200 px-4 py-3 dark:border-gray-700">
									<div class="flex items-center space-x-3">
										{#if $user.picture}
											<img
												src={$user.picture}
												alt={$user.name || 'User'}
												class="h-8 w-8 rounded-full border border-gray-200 dark:border-gray-700"
											/>
										{:else}
											<div
												class="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white dark:bg-white dark:text-gray-900"
											>
												{$user.name?.charAt(0)?.toUpperCase() || 'U'}
											</div>
										{/if}
										<div class="min-w-0 flex-1">
											<p class="truncate text-sm font-medium text-gray-900 dark:text-white">
												{$user.name || 'User'}
											</p>
											<p class="truncate text-xs text-gray-500 dark:text-gray-400">
												{$user.email || ''}
											</p>
										</div>
									</div>
								</div>

								<!-- Menu Items -->
								<div class="py-1">
									<DropdownMenu.Item
										class="flex cursor-pointer items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
										onSelect={() => {
											showSettingsModal = true;
											showProfileDropdown = false;
										}}
									>
										<Settings class="mr-3 h-4 w-4" />
										Settings
									</DropdownMenu.Item>

									<div
										class="flex items-center justify-between px-4 py-2 text-sm text-gray-700 dark:text-gray-300"
									>
										<div class="flex items-center">
											<Palette class="mr-3 h-4 w-4" />
											Dark Mode
										</div>
										<Switch checked={isDarkTheme()} onCheckedChange={handleThemeChange} />
									</div>

									<DropdownMenu.Separator class="my-1 h-px bg-gray-200 dark:bg-gray-700" />

									<DropdownMenu.Item
										class="flex cursor-pointer items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
									>
										<div class="w-full">
											<button
												type="button"
												onclick={async () => {
													await handleSignOut();
												}}
												class="flex w-full items-center text-left"
											>
												<LogOut class="mr-3 h-4 w-4" />
												Sign Out
											</button>
										</div>
									</DropdownMenu.Item>
								</div>
							{:else}
								<!-- Not authenticated menu -->
								<div class="py-1">
									<DropdownMenu.Item
										class="flex cursor-pointer items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
										onSelect={() => {
											showProfileDropdown = false;
											goto('/login');
										}}
									>
										<User class="mr-3 h-4 w-4" />
										Sign In
									</DropdownMenu.Item>

									<DropdownMenu.Separator class="my-1 h-px bg-gray-200 dark:bg-gray-700" />

									<div
										class="flex items-center justify-between px-4 py-2 text-sm text-gray-700 dark:text-gray-300"
									>
										<div class="flex items-center">
											<Palette class="mr-3 h-4 w-4" />
											Dark Mode
										</div>
										<Switch checked={isDarkTheme()} onCheckedChange={handleThemeChange} />
									</div>
								</div>
							{/if}
						</DropdownMenu.Content>
					{/snippet}
				</Dropdown>
			</div>
		</div>
	</div>
</nav>

<!-- Spacer to prevent content from going under fixed navbar -->
<!-- <div class="h-16 bg-white dark:bg-gray-900"></div> -->

<!-- Settings Modal -->
<SettingsModal bind:show={showSettingsModal} />
