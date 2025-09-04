<script lang="ts">
	import '../app.css';
	import Navbar from '$lib/components/ui/Navbar.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import { user, theme } from '$lib/stores';
	import { page } from '$app/state';
	import { Toaster } from 'svelte-sonner';
	import { locales, localizeHref } from '$lib/paraglide/runtime';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	// Update the user store whenever the data changes
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar />

<!-- Main content -->
<main class="overflow-y-auto bg-white dark:bg-gray-900">
	{@render children?.()}
</main>

<div style="display:none">
	{#each locales as locale}
		<a href={localizeHref(page.url.pathname, { locale })}>{locale}</a>
	{/each}
</div>

<Toaster
	theme={$theme.includes('dark')
		? 'dark'
		: $theme === 'system'
			? window && window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light'
			: 'light'}
	richColors
	position="top-center"
/>
