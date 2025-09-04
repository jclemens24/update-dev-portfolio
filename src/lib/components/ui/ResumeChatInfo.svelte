<script lang="ts">
	import { CircleQuestionMark } from 'lucide-svelte';
	import ResumeChatInfoModal from './ResumeChatInfoModal.svelte';

	let {
		variant = 'icon',
		size = 'sm',
		className = ''
	}: {
		variant?: 'icon' | 'button' | 'link';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		className?: string;
	} = $props();

	let showModal = $state(false);

	const sizeClasses = {
		xs: 'h-3 w-3',
		sm: 'h-4 w-4',
		md: 'h-5 w-5',
		lg: 'h-6 w-6'
	};

	const baseClasses = 'inline-flex items-center justify-center rounded-full transition-colors';

	const variantClasses = {
		icon: 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1',
		button:
			'bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-400 dark:hover:bg-blue-800 px-3 py-2 text-sm font-medium',
		link: 'text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium p-1'
	};
</script>

{#if variant === 'button'}
	<button
		onclick={() => (showModal = true)}
		class="{baseClasses} {variantClasses[variant]} {className}"
		title="Learn about Resume Chat"
		aria-label="Learn about Resume Chat feature"
	>
		<CircleQuestionMark class="{sizeClasses[size]} mr-2" />
		How it works
	</button>
{:else if variant === 'link'}
	<button
		onclick={() => (showModal = true)}
		class="{variantClasses[variant]} {className}"
		title="Learn about Resume Chat"
		aria-label="Learn about Resume Chat feature"
	>
		How does this work?
	</button>
{:else}
	<button
		onclick={() => (showModal = true)}
		class="{baseClasses} {variantClasses[variant]} {className}"
		title="Learn about Resume Chat"
		aria-label="Learn about Resume Chat feature"
	>
		<!-- svelte-ignore attribute_quoted -->
		<CircleQuestionMark class={sizeClasses[size]} />
	</button>
{/if}

<ResumeChatInfoModal bind:show={showModal} />
