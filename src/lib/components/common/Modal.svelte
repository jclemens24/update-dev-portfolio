<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';

	import { flyAndScale } from '$lib/utils/index';

	let {
		show = $bindable(true),
		size = 'md',
		containerClassName = 'p-3',
		className = 'bg-white dark:bg-gray-900 rounded-2xl',
		children
	}: {
		show?: boolean;
		size?: string;
		containerClassName?: string;
		className?: string;
		children: Snippet;
	} = $props();

	let modalElement = $state<HTMLElement | null>(null);

	const sizeToWidth = (size: string) => {
		if (size === 'full') {
			return 'w-full';
		}
		if (size === 'xs') {
			return 'w-64';
		} else if (size === 'sm') {
			return 'w-120';
		} else if (size === 'md') {
			return 'w-2xl';
		} else {
			return 'w-4xl';
		}
	};

	const handleKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Escape' && isTopModal()) {
			console.log('Escape');
			show = false;
		}
	};

	const isTopModal = () => {
		const modals = document.getElementsByClassName('modal');
		return modals.length && modals[modals.length - 1] === modalElement;
	};

	$effect(() => {
		if (show && modalElement) {
			document.body.appendChild(modalElement);
			window.addEventListener('keydown', handleKeyDown);
			document.body.style.overflow = 'hidden';
		} else if (modalElement && document.body.contains(modalElement)) {
			window.removeEventListener('keydown', handleKeyDown);
			document.body.removeChild(modalElement);
			document.body.style.overflow = 'unset';
		}
	});

	onDestroy(() => {
		if (modalElement && document.body.contains(modalElement)) {
			window.removeEventListener('keydown', handleKeyDown);
			document.body.removeChild(modalElement);
			document.body.style.overflow = 'unset';
		}
	});
</script>

{#if show}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		bind:this={modalElement}
		class="modal fixed top-0 right-0 bottom-0 left-0 h-screen max-h-dvh w-full bg-black/60 {containerClassName} z-9999 flex justify-center overflow-y-auto overscroll-contain"
		in:fade={{ duration: 10 }}
		onmousedown={() => {
			show = false;
		}}
	>
		<div
			class="m-auto max-w-full {sizeToWidth(size)} {size !== 'full'
				? 'mx-2'
				: ''} scrollbar-hidden min-h-fit shadow-2xl {className}"
			in:flyAndScale
			onmousedown={(e) => {
				e.stopPropagation();
			}}
		>
			{@render children()}
		</div>
	</div>
{/if}

<style>
	.modal-content {
		animation: scaleUp 0.1s ease-out forwards;
	}

	@keyframes scaleUp {
		from {
			transform: scale(0.985);
			opacity: 0;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
</style>
