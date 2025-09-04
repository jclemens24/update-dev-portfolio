<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		Key,
		Eye,
		EyeOff,
		ExternalLink,
		Save,
		Trash2,
		CircleCheck,
		CircleAlert
	} from 'lucide-svelte';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showApiKey = $state(false);
	let apiKeyInput = $state('');
	let isSubmitting = $state(false);

	let hasApiKey = $state(data.user?.api_key !== null && data.user?.api_key !== undefined);
	let maskedApiKey = $state(data.user?.api_key ? `sk-...${data.user.api_key.slice(-4)}` : '');
</script>

<svelte:head>
	<title>Settings - Jordan Clemens</title>
</svelte:head>

<div class="my-8 min-h-screen bg-gray-50 py-8 dark:bg-gray-900">
	<div class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8">
			<h1 class="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
			<p class="mt-2 text-gray-600 dark:text-gray-400">
				Manage your account preferences and API integrations
			</p>
		</div>

		<!-- Success/Error Messages -->
		{#if form?.success}
			<div
				class="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20"
			>
				<div class="flex">
					<CircleCheck class="h-5 w-5 flex-shrink-0 text-green-400" />
					<div class="ml-3">
						<p class="text-sm font-medium text-green-800 dark:text-green-200">
							{form.message}
						</p>
					</div>
				</div>
			</div>
		{/if}

		{#if form?.error}
			<div
				class="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
			>
				<div class="flex">
					<CircleAlert class="h-5 w-5 flex-shrink-0 text-red-400" />
					<div class="ml-3">
						<p class="text-sm font-medium text-red-800 dark:text-red-200">
							{form.error}
						</p>
					</div>
				</div>
			</div>
		{/if}

		<!-- API Key Section -->
		<div
			class="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
		>
			<div class="p-6">
				<div class="mb-4 flex items-center space-x-3">
					<div
						class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900"
					>
						<Key class="h-5 w-5 text-blue-600 dark:text-blue-400" />
					</div>
					<div>
						<h2 class="text-lg font-semibold text-gray-900 dark:text-white">OpenAI API Key</h2>
						<p class="text-sm text-gray-600 dark:text-gray-400">
							Required for resume chat functionality
						</p>
					</div>
				</div>

				{#if hasApiKey}
					<!-- Existing API Key -->
					<div class="mb-4 rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-sm font-medium text-green-800 dark:text-green-200">
									API Key Connected
								</p>
								<p class="text-sm text-green-600 dark:text-green-400">
									Current key: {maskedApiKey}
								</p>
							</div>
							<div class="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
								<div class="h-2 w-2 rounded-full bg-green-500"></div>
								<span>Active</span>
							</div>
						</div>
					</div>

					<!-- Update API Key Form -->
					<form
						method="post"
						action="?/updateApiKey"
						use:enhance={() => {
							isSubmitting = true;
							return async ({ update }) => {
								isSubmitting = false;
								apiKeyInput = '';
								await update();
							};
						}}
						class="space-y-4"
					>
						<div>
							<label
								for="api_key"
								class="block text-sm font-medium text-gray-700 dark:text-gray-300"
							>
								Update API Key
							</label>
							<div class="relative mt-1">
								<input
									type={showApiKey ? 'text' : 'password'}
									name="api_key"
									id="api_key"
									bind:value={apiKeyInput}
									placeholder="sk-..."
									class="block w-full rounded-md border-gray-300 pr-10 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
									required
								/>
								<button
									type="submit"
									formaction="?/updateApiKey"
									onclick={() => (showApiKey = !showApiKey)}
									class="absolute inset-y-0 right-0 flex items-center pr-3"
								>
									{#if showApiKey}
										<EyeOff class="h-4 w-4 text-gray-400" />
									{:else}
										<Eye class="h-4 w-4 text-gray-400" />
									{/if}
								</button>
							</div>
						</div>

						<div class="flex space-x-3">
							<button
								type="submit"
								disabled={isSubmitting || !apiKeyInput.trim()}
								class="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
							>
								<Save class="mr-2 h-4 w-4" />
								{isSubmitting ? 'Updating...' : 'Update Key'}
							</button>

							<button
								type="submit"
								formaction="?/removeApiKey"
								class="inline-flex items-center rounded-md border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 shadow-sm hover:bg-red-50 dark:border-red-600 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
							>
								<Trash2 class="mr-2 h-4 w-4" />
								Remove Key
							</button>
						</div>
					</form>
				{:else}
					<!-- No API Key -->
					<div class="mb-4 rounded-lg bg-yellow-50 p-4 dark:bg-yellow-900/20">
						<p class="text-sm text-yellow-800 dark:text-yellow-200">
							No API key configured. Add your OpenAI API key to enable resume chat.
						</p>
					</div>

					<!-- Add API Key Form -->
					<form
						method="post"
						action="?/updateApiKey"
						use:enhance={() => {
							isSubmitting = true;
							return async ({ update }) => {
								isSubmitting = false;
								apiKeyInput = '';
								await update();
							};
						}}
						class="space-y-4"
					>
						<div>
							<label
								for="api_key"
								class="block text-sm font-medium text-gray-700 dark:text-gray-300"
							>
								OpenAI API Key
							</label>
							<div class="relative mt-1">
								<input
									type={showApiKey ? 'text' : 'password'}
									name="api_key"
									id="api_key"
									bind:value={apiKeyInput}
									placeholder="sk-..."
									class="block w-full rounded-md border-gray-300 pr-10 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
									required
								/>
								<button
									type="button"
									onclick={() => (showApiKey = !showApiKey)}
									class="absolute inset-y-0 right-0 flex items-center pr-3"
								>
									{#if showApiKey}
										<EyeOff class="h-4 w-4 text-gray-400" />
									{:else}
										<Eye class="h-4 w-4 text-gray-400" />
									{/if}
								</button>
							</div>
						</div>

						<button
							type="submit"
							disabled={isSubmitting || !apiKeyInput.trim()}
							class="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
						>
							<Save class="mr-2 h-4 w-4" />
							{isSubmitting ? 'Saving...' : 'Save API Key'}
						</button>
					</form>
				{/if}

				<!-- Help Section -->
				<div class="mt-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-900/50">
					<h3 class="mb-2 text-sm font-medium text-gray-900 dark:text-white">
						How to get your OpenAI API key:
					</h3>
					<ol class="list-inside list-decimal space-y-1 text-sm text-gray-600 dark:text-gray-400">
						<li>
							Visit the <a
								href="https://platform.openai.com/api-keys"
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center text-blue-600 hover:text-blue-500 dark:text-blue-400"
								>OpenAI Platform <ExternalLink class="ml-1 h-3 w-3" /></a
							>
						</li>
						<li>Sign in to your OpenAI account (or create one)</li>
						<li>Click "Create new secret key"</li>
						<li>Copy the key and paste it above</li>
					</ol>
					<div class="mt-3 rounded-md bg-blue-50 p-3 dark:bg-blue-900/20">
						<p class="text-xs text-blue-800 dark:text-blue-200">
							<strong>Security:</strong> Your API key is encrypted and stored securely. It's only used
							for your chat sessions and is never shared or logged.
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
