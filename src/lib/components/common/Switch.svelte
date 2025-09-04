<script lang="ts">
	import { Switch } from 'bits-ui';

	let {
		checked = $bindable(false),
		onCheckedChange
	}: { checked: boolean; onCheckedChange: (checked: boolean) => void } = $props();
</script>

<Switch.Root
	{checked}
	{onCheckedChange}
	class="mx-px flex h-5 min-h-5 w-9 shrink-0 cursor-pointer items-center rounded-full px-[3px] transition  {checked
		? ' bg-emerald-600'
		: 'bg-gray-200 dark:bg-transparent'} outline-1 outline-gray-100 dark:outline-gray-800"
	data-state={checked ? 'checked' : 'unchecked'}
>
	<Switch.Thumb
		data-state={checked ? 'checked' : 'unchecked'}
		class="pointer-events-none block size-4 shrink-0 rounded-full bg-white transition-transform data-[state=checked]:translate-x-3.5 data-[state=unchecked]:translate-x-0 data-[state=unchecked]:shadow-xs "
	/>
</Switch.Root>
