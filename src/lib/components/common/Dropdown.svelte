<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu } from 'bits-ui';

	let {
		show = $bindable(),
		onChange,
		button,
		content
	}: {
		show: boolean;
		onChange: (open: boolean) => void;
		button: Snippet;
		content?: Snippet;
	} = $props();
</script>

<DropdownMenu.Root bind:open={show} onOpenChange={(state) => onChange(state)}>
	<DropdownMenu.Trigger>
		{@render button()}
	</DropdownMenu.Trigger>

	{#if content}
		{@render content()}
	{:else}
		<DropdownMenu.Content
			class="bg-gray-850 z-50 w-full max-w-[130px] rounded-lg border border-gray-900 px-1 py-1.5 text-white"
			sideOffset={8}
			side="bottom"
			align="start"
		>
			<DropdownMenu.Item class="flex items-center px-3 py-2 text-sm  font-medium">
				<div class="flex items-center">Profile</div>
			</DropdownMenu.Item>

			<DropdownMenu.Item class="flex items-center px-3 py-2 text-sm  font-medium">
				<div class="flex items-center">Profile</div>
			</DropdownMenu.Item>

			<DropdownMenu.Item class="flex items-center px-3 py-2 text-sm  font-medium">
				<div class="flex items-center">Profile</div>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	{/if}
</DropdownMenu.Root>
