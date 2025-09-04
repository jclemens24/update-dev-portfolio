<script lang="ts">
	import DOMPurify from 'dompurify';
	import { onDestroy } from 'svelte';
	import tippy from 'tippy.js';
	import type { Placement, Instance } from 'tippy.js';
	import type { Snippet } from 'svelte';

	let {
		content,
		placement = 'top',
		touch = true,
		class: className = 'flex',
		theme = 'dark',
		allowHTML = true,
		options = {},
		children
	}: {
		content: string;
		placement?: Placement;
		touch?: boolean;
		class?: string;
		theme?: string;
		allowHTML?: boolean;
		options?: Record<string, any>;
		children: Snippet;
	} = $props();

	let tooltip = $state<HTMLDivElement | null>(null);

	let tippyInstance = $state<Instance | undefined>(undefined);

	$effect(() => {
		// Only run when tooltipElement or content changes
		if (tooltip && content) {
			if (tippyInstance) {
				tippyInstance.setContent(DOMPurify.sanitize(content));
			} else {
				tippyInstance = tippy(tooltip, {
					content: DOMPurify.sanitize(content),
					placement,
					allowHTML,
					touch,
					...(theme !== '' ? { theme } : { theme: 'dark' }),
					arrow: false,
					offset: [0, 4],
					...options
				});
			}
		} else if (tippyInstance && content === '') {
			tippyInstance.destroy();
			tippyInstance = undefined;
		}

		// Clean up on destroy
		return () => {
			if (tippyInstance) {
				tippyInstance.destroy();
				tippyInstance = undefined;
			}
		};
	});
</script>

<div bind:this={tooltip} aria-label={DOMPurify.sanitize(content)} class={className}>
	{@render children()}
</div>
