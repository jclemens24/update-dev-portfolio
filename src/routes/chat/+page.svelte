<script lang="ts">
	import { MessageCircle, Key, Settings } from 'lucide-svelte';
	import ResumeChatInfo from '$lib/components/ui/ResumeChatInfo.svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	$: hasApiKey = data.hasApiKey;
</script>

<svelte:head>
	<title>Chat with Resume - Jordan Clemens</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 py-8 dark:bg-gray-900">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8 text-center">
			<div class="mb-4 flex justify-center">
				<div
					class="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900"
				>
					<MessageCircle class="h-8 w-8 text-blue-600 dark:text-blue-400" />
				</div>
			</div>
			<h1 class="text-3xl font-bold text-gray-900 dark:text-white">Chat with My Resume</h1>
			<p class="mt-2 text-lg text-gray-600 dark:text-gray-400">
				Ask me anything about my experience, skills, and how I'd fit your role
			</p>
			<div class="mt-4 flex justify-center">
				<ResumeChatInfo variant="button" />
			</div>
		</div>

		{#if !hasApiKey}
			<!-- API Key Required -->
			<div class="mx-auto max-w-2xl">
				<div
					class="rounded-lg border border-yellow-200 bg-yellow-50 p-6 dark:border-yellow-800 dark:bg-yellow-900/20"
				>
					<div class="flex">
						<div class="flex-shrink-0">
							<Key class="h-6 w-6 text-yellow-400" />
						</div>
						<div class="ml-3">
							<h3 class="text-lg font-medium text-yellow-800 dark:text-yellow-200">
								OpenAI API Key Required
							</h3>
							<div class="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
								<p class="mb-3">
									To start chatting with my resume, you'll need to add your OpenAI API key. This
									enables the AI-powered conversation about my experience.
								</p>

								<div class="mb-4 rounded-md bg-yellow-100 p-3 dark:bg-yellow-900/40">
									<h4 class="mb-2 font-medium">Your API key is secure:</h4>
									<ul class="list-inside list-disc space-y-1 text-xs">
										<li>Stored encrypted in our database</li>
										<li>Only used for your chat sessions</li>
										<li>Never shared or logged</li>
										<li>Can be removed anytime</li>
									</ul>
								</div>
							</div>
							<div class="mt-4 flex flex-col gap-3 sm:flex-row">
								<a
									href="https://platform.openai.com/api-keys"
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center rounded-md bg-yellow-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-yellow-500"
								>
									Get OpenAI API Key
								</a>
								<a
									href="/settings"
									class="inline-flex items-center rounded-md border border-yellow-300 bg-white px-3 py-2 text-sm font-semibold text-yellow-700 shadow-sm hover:bg-yellow-50 dark:border-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-200 dark:hover:bg-yellow-900/40"
								>
									<Settings class="mr-2 h-4 w-4" />
									Add Key in Settings
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		{:else}
			<!-- Chat Interface -->
			<div class="mx-auto max-w-4xl">
				<div
					class="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
				>
					<div class="p-6">
						<div class="mb-4 flex items-center justify-between">
							<h2 class="text-lg font-semibold text-gray-900 dark:text-white">Ready to Chat!</h2>
							<div class="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
								<div class="h-2 w-2 rounded-full bg-green-500"></div>
								<span>API Connected</span>
							</div>
						</div>

						<!-- Placeholder chat interface -->
						<div
							class="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center dark:border-gray-600"
						>
							<MessageCircle class="mx-auto mb-4 h-12 w-12 text-gray-400" />
							<h3 class="mb-2 text-lg font-medium text-gray-900 dark:text-white">
								Chat Interface Coming Soon
							</h3>
							<p class="mb-4 text-gray-600 dark:text-gray-400">
								The chat interface is being built. Once ready, you'll be able to:
							</p>
							<ul
								class="mx-auto max-w-md space-y-2 text-left text-sm text-gray-600 dark:text-gray-400"
							>
								<li>• Ask about my technical skills and experience</li>
								<li>• Get insights on role compatibility</li>
								<li>• Explore my project history</li>
								<li>• Compare my background to job requirements</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		{/if}

		<!-- Sample Questions -->
		<div class="mx-auto mt-12 max-w-2xl">
			<h3 class="mb-4 text-center text-lg font-medium text-gray-900 dark:text-white">
				Example Questions You Can Ask
			</h3>
			<div class="grid gap-3">
				{#each ["What's your experience with React and TypeScript?", 'How would you fit into a senior frontend role?', 'Tell me about your most challenging project', "What's your experience with SvelteKit?", 'How do you approach system design?', "What's your testing philosophy?"] as question}
					<div
						class="rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
					>
						"{question}"
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
