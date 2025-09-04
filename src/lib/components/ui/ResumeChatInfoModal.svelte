<script lang="ts">
	import { MessageCircle, Key, LogIn, CircleCheck, X } from 'lucide-svelte';
	import Modal from '../common/Modal.svelte';
	import { user } from '$lib/stores';

	let {
		show = $bindable(false)
	}: {
		show?: boolean;
	} = $props();

	// Check if user is authenticated and has API key
	let isAuthenticated = $derived($user !== null);
	let hasApiKey = $derived($user?.api_key !== null && $user?.api_key !== undefined);
	let canUseChat = $derived(isAuthenticated && hasApiKey);

	const steps = $derived(() => {
		return [
			{
				id: 'auth',
				title: 'Sign In',
				description: 'Authenticate with your GitHub account to get started',
				icon: LogIn,
				completed: isAuthenticated,
				action: !isAuthenticated ? '/login' : null
			},
			{
				id: 'api-key',
				title: 'Add OpenAI API Key',
				description: 'Upload your OpenAI API key to enable AI-powered resume chat',
				icon: Key,
				completed: hasApiKey,
				action: isAuthenticated && !hasApiKey ? '/settings' : null
			},
			{
				id: 'chat',
				title: 'Start Chatting',
				description: 'Ask questions about my experience and how I fit your job requirements',
				icon: MessageCircle,
				completed: canUseChat,
				action: canUseChat ? '/chat' : null
			}
		];
	});
</script>

<Modal bind:show size="md">
	<div class="p-6">
		<!-- Header -->
		<div class="mb-6 flex items-center justify-between">
			<div class="flex items-center space-x-3">
				<div
					class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900"
				>
					<MessageCircle class="h-5 w-5 text-blue-600 dark:text-blue-400" />
				</div>
				<div>
					<h2 class="text-xl font-semibold text-gray-900 dark:text-white">Chat with My Resume</h2>
					<p class="text-sm text-gray-600 dark:text-gray-400">
						AI-powered conversations about my experience
					</p>
				</div>
			</div>
			<button
				onclick={() => (show = false)}
				class="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
			>
				<X class="h-5 w-5" />
			</button>
		</div>

		<!-- Feature Description -->
		<div
			class="mb-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4 dark:from-blue-900/20 dark:to-indigo-900/20"
		>
			<h3 class="mb-2 font-medium text-gray-900 dark:text-white">
				🤖 What can you do with Resume Chat?
			</h3>
			<ul class="list-inside list-disc space-y-1 px-2 text-sm text-gray-700 dark:text-gray-300">
				<li>Ask about my technical skills and experience</li>
				<li>Get insights on how I'd fit your specific role</li>
				<li>Explore my project history and achievements</li>
				<li>Compare my background to job requirements</li>
			</ul>
		</div>

		<!-- Steps -->
		<div class="space-y-4">
			<h3 class="font-medium text-gray-900 underline underline-offset-1 dark:text-white">
				Getting Started
			</h3>

			{#each steps() as step, index}
				<div class="flex items-start space-x-4">
					<!-- Step indicator -->
					<div
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full {step.completed
							? 'bg-green-100 dark:bg-green-900'
							: 'bg-gray-100 dark:bg-gray-800'}"
					>
						{#if step.completed}
							<CircleCheck class="h-4 w-4 text-green-600 dark:text-green-400" />
						{:else}
							{@const IconComponent = step.icon}
							<IconComponent class="h-4 w-4 text-gray-600 dark:text-gray-400" />
						{/if}
					</div>

					<!-- Step content -->
					<div class="min-w-0 flex-1">
						<div class="flex items-center space-x-2">
							<h4 class="font-medium text-gray-900 dark:text-white">
								{index + 1}. {step.title}
							</h4>
							{#if step.completed}
								<span
									class="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200"
								>
									Complete
								</span>
							{/if}
						</div>
						<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
							{step.description}
						</p>

						{#if step.action && !step.completed}
							<a
								href={step.action}
								class="mt-2 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
								onclick={() => (show = false)}
							>
								{step.id === 'auth'
									? 'Sign In Now'
									: step.id === 'api-key'
										? 'Add API Key'
										: 'Start Chat'}
								→
							</a>
						{:else if step.action && step.completed && step.id === 'chat'}
							<a
								href={step.action}
								class="mt-2 inline-flex items-center text-sm font-medium text-green-600 hover:text-green-500 dark:text-green-400 dark:hover:text-green-300"
								onclick={() => (show = false)}
							>
								Start Chatting →
							</a>
						{/if}
					</div>
				</div>
			{/each}
		</div>

		<!-- API Key Information -->
		{#if isAuthenticated && !hasApiKey}
			<div
				class="mt-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800 dark:bg-yellow-900/20"
			>
				<div class="flex">
					<div class="flex-shrink-0">
						<Key class="h-5 w-5 text-yellow-400" />
					</div>
					<div class="ml-3">
						<h3 class="text-sm font-medium text-yellow-800 dark:text-yellow-200">
							OpenAI API Key Required
						</h3>
						<div class="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
							<p>
								You'll need an OpenAI API key to power the chat feature. Don't worry - your key is:
							</p>
							<ul class="mt-1 list-inside list-disc space-y-1">
								<li>Stored securely and encrypted</li>
								<li>Only used for your chat sessions</li>
								<li>Never shared or logged</li>
								<li>Can be removed anytime in settings</li>
							</ul>
						</div>
						<div class="mt-3">
							<a
								href="https://platform.openai.com/api-keys"
								target="_blank"
								rel="noopener noreferrer"
								class="text-sm font-medium text-yellow-800 hover:text-yellow-600 dark:text-yellow-200 dark:hover:text-yellow-100"
							>
								Get your API key from OpenAI →
							</a>
						</div>
					</div>
				</div>
			</div>
		{/if}

		<!-- Ready state -->
		{#if canUseChat}
			<div
				class="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20"
			>
				<div class="flex">
					<div class="flex-shrink-0">
						<CircleCheck class="h-5 w-5 text-green-400" />
					</div>
					<div class="ml-3">
						<h3 class="text-sm font-medium text-green-800 dark:text-green-200">You're all set!</h3>
						<p class="mt-1 text-sm text-green-700 dark:text-green-300">
							Everything is configured. You can now start chatting with my resume and ask any
							questions about my experience.
						</p>
						<div class="mt-3">
							<a
								href="/chat"
								onclick={() => (show = false)}
								class="inline-flex items-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500"
							>
								Start Chat Now
							</a>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</Modal>
