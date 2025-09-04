<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { APP_NAME } from '$lib/constants';
	import { user } from '$lib/stores';

	let { children }: { children?: Snippet } = $props();

	let loaded: boolean = $state(false);

	$effect(() => {
		if (!$user && !page.url.pathname.includes('/login')) {
			goto('/login');
		}
		if ($user?.role !== 'admin') {
			goto('/');
		}
	});

	onMount(() => {
		loaded = true;

		return () => {
			loaded = false;
		};
	});
</script>

<svelte:head>
	<title>
		{'Admin Panel'} | {APP_NAME}
	</title>
</svelte:head>

{#if loaded}
	<div class="flex h-screen w-full max-w-full flex-col">
		<div class="flex-1 px-4">
			{@render children?.()}
		</div>
	</div>
{/if}
