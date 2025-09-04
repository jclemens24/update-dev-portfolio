<!-- routes/login/+page.svelte -->
<div
	class="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"
>
	<!-- Animated background elements -->
	<div class="absolute inset-0">
		<!-- Floating shapes -->
		<div
			class="animate-blob absolute top-20 left-20 h-72 w-72 rounded-full bg-blue-500 opacity-20 mix-blend-multiply blur-xl filter"
		></div>
		<div
			class="animate-blob animation-delay-2000 absolute top-40 right-20 h-72 w-72 rounded-full bg-purple-500 opacity-20 mix-blend-multiply blur-xl filter"
		></div>
		<div
			class="animate-blob animation-delay-4000 absolute -bottom-8 left-40 h-72 w-72 rounded-full bg-pink-500 opacity-20 mix-blend-multiply blur-xl filter"
		></div>

		<!-- Grid pattern overlay -->
		<div class="bg-grid-white/[0.02] absolute inset-0 bg-[size:50px_50px]"></div>
	</div>

	<!-- Main content -->
	<div class="relative z-10 flex min-h-screen items-center justify-center px-4">
		<div class="w-full max-w-md">
			<!-- Glass morphism card -->
			<div class="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
				<!-- Welcome section -->
				<div class="mb-8 text-center">
					<div
						class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg"
					>
						<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
							></path>
						</svg>
					</div>
					<h1 class="mb-2 text-3xl font-bold text-white">Welcome Back</h1>
					<p class="text-white/70">Sign in to your account to continue</p>
				</div>

				<!-- OAuth buttons -->
				<div class="space-y-4">
					<a
						href="/login/github"
						class="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-[#24292e] px-6 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#2c3238] hover:shadow-xl"
					>
						<div
							class="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
						></div>
						<svg class="relative z-10 h-5 w-5" viewBox="0 0 16 16" fill="currentColor">
							<path
								fill-rule="evenodd"
								d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
							/>
						</svg>
						<span class="relative z-10">Continue with GitHub</span>
					</a>

					<a
						href="/login/google"
						class="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 font-medium text-gray-800 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-50 hover:shadow-xl"
					>
						<div
							class="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
						></div>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 48 48"
							class="relative z-10 h-5 w-5"
						>
							<path
								fill="#fbc02d"
								d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12 s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20 s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
							/><path
								fill="#e53935"
								d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039 l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
							/><path
								fill="#4caf50"
								d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36 c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
							/><path
								fill="#1565c0"
								d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571 c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
							/>
						</svg>
						<span class="relative z-10">Continue with Google</span>
					</a>

					<a
						href="/login/facebook"
						class="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-[#1877F2] px-6 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#166FE5] hover:shadow-xl"
					>
						<div
							class="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
						></div>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 48 48"
							class="relative z-10 h-5 w-5"
						>
							<linearGradient
								id="Ld6sqrtcxMyckEl6xeDdMa"
								x1="9.993"
								x2="40.615"
								y1="9.993"
								y2="40.615"
								gradientUnits="userSpaceOnUse"
							>
								<stop offset="0" stop-color="#2aa4f4" />
								<stop offset="1" stop-color="#007ad9" />
							</linearGradient>
							<path
								fill="url(#Ld6sqrtcxMyckEl6xeDdMa)"
								d="M24,4C12.954,4,4,12.954,4,24s8.954,20,20,20s20-8.954,20-20S35.046,4,24,4z"
							/>
							<path
								fill="#fff"
								d="M26.707,29.301h5.176l0.813-5.258h-5.989v-2.874c0-2.184,0.714-4.121,2.757-4.121h3.283V12.46 c-0.577-0.078-1.797-0.248-4.102-0.248c-4.814,0-7.636,2.542-7.636,8.334v3.498H16.06v5.258h4.948v14.452 C21.988,43.9,22.981,44,24,44c0.921,0,1.82-0.084,2.707-0.204V29.301z"
							/>
						</svg>
						<span class="relative z-10">Continue with Facebook</span>
					</a>
				</div>

				<!-- Footer -->
				<div class="mt-8 text-center">
					<p class="text-sm text-white/50">
						By signing in, you agree to our
						<a href="#" class="text-blue-400 transition-colors hover:text-blue-300"
							>Terms of Service</a
						>
						and
						<a href="#" class="text-blue-400 transition-colors hover:text-blue-300"
							>Privacy Policy</a
						>
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	@keyframes blob {
		0% {
			transform: translate(0px, 0px) scale(1);
		}
		33% {
			transform: translate(30px, -50px) scale(1.1);
		}
		66% {
			transform: translate(-20px, 20px) scale(0.9);
		}
		100% {
			transform: translate(0px, 0px) scale(1);
		}
	}

	.animate-blob {
		animation: blob 7s infinite;
	}

	.animation-delay-2000 {
		animation-delay: 2s;
	}

	.animation-delay-4000 {
		animation-delay: 4s;
	}

	.bg-grid-white\/\[0\.02\] {
		background-image: radial-gradient(circle, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
	}
</style>
