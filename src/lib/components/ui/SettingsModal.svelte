<script lang="ts">
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';
	import { browser } from '$app/environment';
	import { Search, X } from 'lucide-svelte';
	import { theme, font, animationsEnabled, reducedMotion } from '$lib/stores';
	import Modal from '../common/Modal.svelte';
	import Cog from '../icons/Cog.svelte';
	import UserAccount from '../icons/UserAccount.svelte';
	import Account from './settings/Account.svelte';
	import { toast } from 'svelte-sonner';

	let {
		show = $bindable(false)
	}: {
		show?: boolean;
	} = $props();

	// Settings stores

	interface SettingsTab {
		id: string;
		title: string;
		keywords: string[];
		icon: any;
	}

	const searchData: SettingsTab[] = [
		{
			id: 'appearance',
			title: 'Appearance',
			keywords: ['appearance', 'theme', 'font', 'typography', 'dark', 'light', 'visual', 'style'],
			icon: 'appearance'
		},
		{
			id: 'accessibility',
			title: 'Accessibility',
			keywords: ['accessibility', 'a11y', 'motion', 'animation', 'reduced', 'focus', 'keyboard'],
			icon: 'accessibility'
		},
		{
			id: 'about',
			title: 'About',
			keywords: ['about', 'info', 'version', 'portfolio', 'developer', 'contact'],
			icon: 'about'
		},
		{
			id: 'account',
			title: 'Account',
			keywords: [
				'account',
				'profile',
				'security',
				'privacy',
				'settings',
				'login',
				'useraccount',
				'userdata',
				'api',
				'apikey',
				'userprofile',
				'profiledetails',
				'accountsettings',
				'accountpreferences',
				'securitysettings',
				'privacysettings'
			],
			icon: 'user'
		}
	];

	const fonts = [
		{ id: 'inter', name: 'Inter', class: 'font-inter', description: 'Clean & Modern' },
		{
			id: 'playfair',
			name: 'Playfair Display',
			class: 'font-playfair',
			description: 'Elegant Serif'
		},
		{ id: 'poppins', name: 'Poppins', class: 'font-poppins', description: 'Friendly Sans' },
		{
			id: 'jetbrains',
			name: 'JetBrains Mono',
			class: 'font-jetbrains',
			description: 'Developer Font'
		},
		{ id: 'crimson', name: 'Crimson Text', class: 'font-crimson', description: 'Classic Reading' }
	];

	let search = $state('');
	let visibleTabs = $state(searchData.map((tab) => tab.id));
	let selectedTab = $state('appearance');
	let searchDebounceTimeout: ReturnType<typeof setTimeout> | null = null;

	const searchSettings = (query: string): string[] => {
		const lowerCaseQuery = query.toLowerCase().trim();
		return searchData
			.filter(
				(tab) =>
					tab.title.toLowerCase().includes(lowerCaseQuery) ||
					tab.keywords.some((keyword) => keyword.includes(lowerCaseQuery))
			)
			.map((tab) => tab.id);
	};

	const searchDebounceHandler = () => {
		if (searchDebounceTimeout) clearTimeout(searchDebounceTimeout);
		searchDebounceTimeout = setTimeout(() => {
			visibleTabs = searchSettings(search);
			if (visibleTabs.length > 0 && !visibleTabs.includes(selectedTab)) {
				selectedTab = visibleTabs[0];
			}
		}, 100);
	};

	// Apply settings functions
	function applyFont(fontValue: string) {
		if (browser) {
			localStorage.setItem('font', fontValue);
			fonts.forEach((f) => document.documentElement.classList.remove(`font-${f.id}`));
			document.documentElement.classList.add(`font-${fontValue}`);
		}
	}

	function applyTheme(themeValue: string) {
		if (browser) {
			localStorage.setItem('theme', themeValue);
			document.documentElement.classList.toggle('dark', themeValue === 'dark');
		}
	}

	function applyAnimations(enabled: boolean) {
		if (browser) {
			localStorage.setItem('animationsEnabled', enabled.toString());
			document.documentElement.classList.toggle('no-animations', !enabled);
		}
	}

	function applyReducedMotion(enabled: boolean) {
		if (browser) {
			localStorage.setItem('reducedMotion', enabled.toString());
			document.documentElement.classList.toggle('reduce-motion', enabled);
		}
	}

	onMount(() => {
		// Load saved settings
		const savedFont = localStorage.getItem('font') || 'inter';
		const savedAnimations = localStorage.getItem('animationsEnabled') !== 'false';
		const savedReducedMotion = localStorage.getItem('reducedMotion') === 'true';

		font.set(savedFont);
		theme.set(localStorage.theme);
		animationsEnabled.set(savedAnimations);
		reducedMotion.set(savedReducedMotion);

		// Apply settings
		applyFont(savedFont);
		applyTheme($theme);
		applyAnimations(savedAnimations);
		applyReducedMotion(savedReducedMotion);
	});

	// Subscribe to store changes
	font.subscribe(applyFont);
	theme.subscribe(applyTheme);
	animationsEnabled.subscribe(applyAnimations);
	reducedMotion.subscribe(applyReducedMotion);
</script>

<Modal
	bind:show
	size="xl"
	className="bg-white dark:bg-gray-900 rounded-2xl max-h-[90vh] overflow-hidden"
>
	<div class="flex h-full flex-col text-gray-700 dark:text-gray-100">
		<!-- Header -->
		<div
			class="flex items-center justify-between border-b border-gray-200 px-6 pt-6 pb-4 dark:border-gray-700 dark:text-gray-300"
		>
			<div class="flex items-center space-x-3">
				<Cog className="w-6 h-6" />
				<h2 class="text-xl font-semibold">Settings</h2>
			</div>
			<button
				class="rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
				onclick={() => {
					show = false;
				}}
				aria-label="Close settings"
			>
				<X size={20} />
			</button>
		</div>

		<!-- Content -->
		<div class="flex flex-1 overflow-hidden">
			<!-- Sidebar -->
			<div class="flex w-64 flex-col border-r border-gray-200 dark:border-gray-700">
				<!-- Search -->
				<div class="border-b border-gray-200 p-4 dark:border-gray-700">
					<div class="relative">
						<Search
							size={16}
							class="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-400"
						/>
						<input
							class="w-full rounded-lg border border-gray-300 bg-white py-2 pr-4 pl-10 text-sm placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:placeholder-gray-400"
							bind:value={search}
							oninput={searchDebounceHandler}
							placeholder="Search settings..."
						/>
					</div>
				</div>

				<!-- Tabs -->
				<div class="flex-1 overflow-y-auto p-2">
					{#if visibleTabs.length > 0}
						{#each visibleTabs as tabId (tabId)}
							{@const tabData = searchData.find((t) => t.id === tabId)}
							{#if tabData}
								<button
									class="flex w-full items-center space-x-3 rounded-lg px-3 py-2.5 text-left transition-colors {selectedTab ===
									tabId
										? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
										: 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'}"
									onclick={() => {
										selectedTab = tabId;
									}}
								>
									<div class="flex-shrink-0">
										{#if tabData.icon === 'appearance'}
											<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
												/>
											</svg>
										{:else if tabData.icon === 'accessibility'}
											<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
												/>
											</svg>
										{:else if tabData.icon === 'about'}
											<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
												/>
											</svg>
										{:else if tabData.icon === 'user'}
											<UserAccount />
										{/if}
									</div>
									<span class="font-medium">{tabData.title}</span>
								</button>
							{/if}
						{/each}
					{:else}
						<div class="py-8 text-center text-gray-500 dark:text-gray-400">
							<p>No results found</p>
						</div>
					{/if}
				</div>
			</div>

			<!-- Main Content -->
			<div class="max-h-[32rem] flex-1 overflow-y-auto md:min-h-[32rem]">
				{#if selectedTab === 'appearance'}
					<div class="space-y-8 p-6">
						<div>
							<h3 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Appearance</h3>

							<!-- Theme Selection -->
							<div class="space-y-4">
								<div>
									<div class="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
										Theme
									</div>
									<div
										class="grid grid-cols-2 gap-3"
										role="radiogroup"
										aria-label="Theme selection"
									>
										<button
											class="rounded-lg border-2 p-4 text-left transition-colors {$theme === 'light'
												? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
												: 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'}"
											onclick={() => theme.set('light')}
											role="radio"
											aria-checked={$theme === 'light'}
											aria-label="Light theme"
										>
											<div class="flex items-center space-x-3">
												<div class="h-4 w-4 rounded border border-gray-300 bg-white"></div>
												<span class="font-medium">Light</span>
											</div>
										</button>
										<button
											class="rounded-lg border-2 p-4 text-left transition-colors {$theme === 'dark'
												? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
												: 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'}"
											onclick={() => theme.set('dark')}
											role="radio"
											aria-checked={$theme === 'dark'}
											aria-label="Dark theme"
										>
											<div class="flex items-center space-x-3">
												<div class="h-4 w-4 rounded bg-gray-900"></div>
												<span class="font-medium">Dark</span>
											</div>
										</button>
									</div>
								</div>

								<!-- Font Selection -->
								<div>
									<div class="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
										Font Family
									</div>
									<div class="space-y-2" role="radiogroup" aria-label="Font family selection">
										{#each fonts as fontOption}
											<button
												class="w-full rounded-lg border-2 p-4 text-left transition-colors {$font ===
												fontOption.id
													? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
													: 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'}"
												onclick={() => font.set(fontOption.id)}
												role="radio"
												aria-checked={$font === fontOption.id}
												aria-label="Select {fontOption.name} font"
											>
												<div class="flex items-center justify-between">
													<div>
														<div class="font-medium {fontOption.class}">{fontOption.name}</div>
														<div class="text-sm text-gray-500 dark:text-gray-400">
															{fontOption.description}
														</div>
													</div>
													{#if $font === fontOption.id}
														<div class="h-2 w-2 rounded-full bg-blue-500"></div>
													{/if}
												</div>
											</button>
										{/each}
									</div>
								</div>
							</div>
						</div>
					</div>
				{:else if selectedTab === 'accessibility'}
					<div class="space-y-8 p-6">
						<div>
							<h3 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
								Accessibility
							</h3>

							<div class="space-y-6">
								<!-- Animations Toggle -->
								<div class="flex items-center justify-between">
									<div>
										<div class="text-sm font-medium text-gray-700 dark:text-gray-300">
											Enable Animations
										</div>
										<p class="text-xs text-gray-500 dark:text-gray-400">
											Turn off to disable transitions and animations
										</p>
									</div>
									<button
										class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors {$animationsEnabled
											? 'bg-blue-600'
											: 'bg-gray-200 dark:bg-gray-700'}"
										onclick={() => animationsEnabled.set(!$animationsEnabled)}
										role="switch"
										aria-checked={$animationsEnabled}
										aria-label="Toggle animations"
									>
										<span
											class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform {$animationsEnabled
												? 'translate-x-6'
												: 'translate-x-1'}"
										></span>
									</button>
								</div>

								<!-- Reduced Motion Toggle -->
								<div class="flex items-center justify-between">
									<div>
										<div class="text-sm font-medium text-gray-700 dark:text-gray-300">
											Reduce Motion
										</div>
										<p class="text-xs text-gray-500 dark:text-gray-400">
											Minimize motion for users with vestibular disorders
										</p>
									</div>
									<button
										class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors {$reducedMotion
											? 'bg-blue-600'
											: 'bg-gray-200 dark:bg-gray-700'}"
										onclick={() => reducedMotion.set(!$reducedMotion)}
										role="switch"
										aria-checked={$reducedMotion}
										aria-label="Toggle reduced motion"
									>
										<span
											class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform {$reducedMotion
												? 'translate-x-6'
												: 'translate-x-1'}"
										></span>
									</button>
								</div>
							</div>
						</div>
					</div>
				{:else if selectedTab === 'about'}
					<div class="space-y-8 p-6">
						<div>
							<h3 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">About</h3>

							<div class="space-y-6">
								<div class="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
									<h4 class="mb-2 font-medium text-gray-900 dark:text-white">
										Developer Portfolio
									</h4>
									<p class="mb-4 text-sm text-gray-600 dark:text-gray-400">
										A modern portfolio built with SvelteKit, TypeScript, and Tailwind CSS.
									</p>
									<div class="space-y-1 text-xs text-gray-500 dark:text-gray-500">
										<p>Version: 1.0.0</p>
										<p>Built with: SvelteKit 5, TypeScript, Tailwind CSS</p>
										<p>Last Updated: January 2025</p>
									</div>
								</div>

								<div class="rounded-lg border border-gray-200 p-6 dark:border-gray-700">
									<h4 class="mb-3 font-medium text-gray-900 dark:text-white">Keyboard Shortcuts</h4>
									<div class="space-y-2 text-sm">
										<div class="flex justify-between">
											<span class="text-gray-600 dark:text-gray-400">Open Settings</span>
											<kbd class="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800"
												>Cmd + ,</kbd
											>
										</div>
										<div class="flex justify-between">
											<span class="text-gray-600 dark:text-gray-400">Toggle Theme</span>
											<kbd class="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800"
												>Cmd + Shift + T</kbd
											>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				{:else if selectedTab === 'account'}
					<div class="space-y-8 p-6">
						<Account
							saveHandler={async () => {
								console.log('saveHandler');
								toast.success('Profile updated successfully');
							}}
						/>
					</div>
				{/if}
			</div>
		</div>
	</div>
</Modal>
