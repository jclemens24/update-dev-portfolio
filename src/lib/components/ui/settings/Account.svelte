<script lang="ts">
	import { getContext, onMount } from 'svelte';
	import { toast } from 'svelte-sonner';

	import { getSessionUser, updateUserProfile, getAPIKey, createAPIKey } from '$lib/apis/users';
	import { user } from '$lib/stores';
	import { canvasPixelTest, generateInitialsImage } from '$lib/utils';
	import { copyToClipboard } from '$lib/utils';
	import { getGravatarUrl } from '$lib/apis/utils';
	import SensitiveInput from '$lib/components/common/SensitiveInput.svelte';

	let { saveHandler }: { saveHandler: () => void } = $props();

	let name = $state('');
	let profileImageUrl = $state('');
	let showAPIKeys = $state(false);
	let apiKeyCopied = $state(false);
	let APIKey = $state('');
	let profileImageInputElement: HTMLInputElement;

	const submitHandler = async () => {
		if ($user?.name && name !== $user.name) {
			if (profileImageUrl === generateInitialsImage($user.name) || profileImageUrl === '') {
				profileImageUrl = generateInitialsImage(name);
			}
		}

		const updatedUser = await updateUserProfile({ name: name, picture: profileImageUrl }).catch(
			(error: unknown) => {
				toast.error(`${error}`);
			}
		);
		console.log(updatedUser);
		if (updatedUser) {
			// Get Session User Info
			const sessionUser = await getSessionUser().catch((error: unknown) => {
				toast.error(`${error}`);
				return null;
			});

			user.set(sessionUser?.user ?? null);
			return true;
		}
		return false;
	};

	onMount(async () => {
		name = $user?.name ?? '';
		profileImageUrl = $user?.picture ?? '';

		const apiKeyResponse = await getAPIKey().catch((error: unknown) => {
			console.log(error);
			return { api_key: null };
		});
		APIKey = apiKeyResponse?.api_key ?? '';
	});
</script>

<div class="flex h-full flex-col justify-between text-sm">
	<div class=" max-h-112 space-y-3 overflow-y-scroll lg:max-h-full">
		<input
			id="profile-image-input"
			bind:this={profileImageInputElement}
			type="file"
			hidden
			accept="image/*"
			onchange={(e) => {
				const files = profileImageInputElement.files ?? [];
				let reader = new FileReader();
				reader.onload = (event) => {
					let originalImageUrl = `${event.target?.result}`;

					const img = new Image();
					img.src = originalImageUrl;

					img.onload = function () {
						const canvas = document.createElement('canvas');
						const ctx = canvas.getContext('2d');

						// Calculate the aspect ratio of the image
						const aspectRatio = img.width / img.height;

						// Calculate the new width and height to fit within 250x250
						let newWidth, newHeight;
						if (aspectRatio > 1) {
							newWidth = 250 * aspectRatio;
							newHeight = 250;
						} else {
							newWidth = 250;
							newHeight = 250 / aspectRatio;
						}

						// Set the canvas size
						canvas.width = 250;
						canvas.height = 250;

						// Calculate the position to center the image
						const offsetX = (250 - newWidth) / 2;
						const offsetY = (250 - newHeight) / 2;

						// Draw the image on the canvas
						ctx?.drawImage(img, offsetX, offsetY, newWidth, newHeight);

						// Get the base64 representation of the compressed image
						const compressedSrc = canvas.toDataURL('image/jpeg');

						// Display the compressed image
						profileImageUrl = compressedSrc;

						profileImageInputElement.files = null;
					};
				};

				if (
					files.length > 0 &&
					['image/gif', 'image/webp', 'image/jpeg', 'image/png'].includes(files[0]['type'])
				) {
					reader.readAsDataURL(files[0]);
				}
			}}
		/>

		<div class="space-y-1">
			<div class="flex space-x-5">
				<div class="flex flex-col">
					<div class="mt-2 self-center">
						<button
							class="relative rounded-full dark:bg-gray-700"
							type="button"
							onclick={() => {
								profileImageInputElement.click();
							}}
						>
							<img
								src={profileImageUrl !== '' ? profileImageUrl : generateInitialsImage(name)}
								alt="profile"
								class=" size-16 rounded-full object-cover"
							/>

							<div
								class="absolute top-0 right-0 bottom-0 left-0 flex h-full w-full justify-center overflow-hidden rounded-full bg-gray-700 bg-fixed opacity-0 transition duration-300 ease-in-out hover:opacity-50"
							>
								<div class="my-auto text-gray-100">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 20 20"
										fill="currentColor"
										class="h-5 w-5"
									>
										<path
											d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z"
										/>
									</svg>
								</div>
							</div>
						</button>
					</div>
				</div>

				<div class="flex flex-1 flex-col gap-0.5 self-center">
					<div class=" mb-0.5 text-sm font-medium">Profile Image</div>

					<div>
						<button
							class=" dark:bg-gray-850 rounded-full bg-gray-100 px-4 py-0.5 text-center text-xs text-gray-800 dark:text-gray-400"
							onclick={async () => {
								if (canvasPixelTest()) {
									profileImageUrl = generateInitialsImage(name);
								} else {
									toast.info(
										'Fingerprint spoofing detected: Unable to use initials as avatar. Defaulting to default profile image.'
									);
								}
							}}>Use Initials</button
						>

						<button
							class=" dark:bg-gray-850 rounded-full bg-gray-100 px-4 py-0.5 text-center text-xs text-gray-800 dark:text-gray-400"
							onclick={async () => {
								const res = await getGravatarUrl($user?.email ?? '');
								console.log(res);
								profileImageUrl = res.url;
							}}>Use Gravatar</button
						>

						<button
							class=" rounded-lg px-2 py-1 text-center text-xs text-gray-800 dark:text-gray-400"
							onclick={async () => {
								profileImageUrl = '/user.png';
							}}>Remove</button
						>
					</div>
				</div>
			</div>

			<div class="pt-0.5">
				<div class="flex w-full flex-col">
					<div class=" mb-1 text-xs font-medium">Name</div>

					<div class="flex-1">
						<input
							class="dark:bg-gray-850 w-full text-sm outline-hidden dark:text-gray-300"
							type="text"
							bind:value={name}
							required
							placeholder="Enter your name"
						/>
					</div>
				</div>
			</div>
		</div>

		<hr class="dark:border-gray-850 my-2 border-gray-50" />

		<div class="flex items-center justify-between text-sm">
			<div class="font-medium">OpenAI API Key</div>
			<button
				class=" text-xs font-medium text-gray-500"
				type="button"
				onclick={() => {
					showAPIKeys = !showAPIKeys;
				}}>{showAPIKeys ? 'Hide' : 'Show'}</button
			>
		</div>

		{#if showAPIKeys}
			<div class="flex flex-col gap-4">
				<div class="w-full justify-between">
					<div class="flex w-full justify-between">
						<div class="self-center text-xs font-medium">API Key</div>
					</div>

					<div class="m-2 flex">
						<SensitiveInput id="api-key" value={APIKey ?? ''} readOnly={false} />

						<button
							class="dark:hover:bg-gray-850 ml-1.5 rounded-lg px-1.5 py-1 transition"
							onclick={() => {
								copyToClipboard(APIKey ?? '');
								apiKeyCopied = true;
								toast.success('API Key copied to clipboard');
								setTimeout(() => {
									apiKeyCopied = false;
								}, 2000);
							}}
						>
							{#if apiKeyCopied}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 20 20"
									fill="currentColor"
									class="h-4 w-4"
								>
									<path
										fill-rule="evenodd"
										d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
										clip-rule="evenodd"
									/>
								</svg>
							{:else}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 16 16"
									fill="currentColor"
									class="h-4 w-4"
								>
									<path
										fill-rule="evenodd"
										d="M11.986 3H12a2 2 0 0 1 2 2v6a2 2 0 0 1-1.5 1.937V7A2.5 2.5 0 0 0 10 4.5H4.063A2 2 0 0 1 6 3h.014A2.25 2.25 0 0 1 8.25 1h1.5a2.25 2.25 0 0 1 2.236 2ZM10.5 4v-.75a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75V4h3Z"
										clip-rule="evenodd"
									/>
									<path
										fill-rule="evenodd"
										d="M3 6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H3Zm1.75 2.5a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5h-3.5ZM4 11.75a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 0 1.5h-3.5a.75.75 0 0 1-.75-.75Z"
										clip-rule="evenodd"
									/>
								</svg>
							{/if}
						</button>
					</div>
				</div>
			</div>
		{/if}
	</div>

	<div class="flex justify-end pt-3 text-sm font-medium">
		<button
			class="rounded-full bg-black px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-gray-100"
			onclick={async () => {
				const res = await submitHandler();

				if (res) {
					saveHandler();
				}
			}}
		>
			Save
		</button>
	</div>
</div>
