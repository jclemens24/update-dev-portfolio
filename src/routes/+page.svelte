<script lang="ts">
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { theme, user } from '$lib/stores';
	import { Github, Linkedin, Mail, ExternalLink, ArrowRight } from 'lucide-svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	onMount(() => {
		console.log('session data: ', data.session);

		console.log('user data: ', data.user);
		user.set(data.user ?? null);
		console.log('user store ', $user);
	});

	const skills = [
		{
			category: 'Frontend',
			technologies: ['React', 'Svelte', 'TypeScript', 'Next.js', 'Tailwind CSS']
		},
		{
			category: 'Backend',
			technologies: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker']
		},
		{
			category: 'Design',
			technologies: ['Figma', 'Framer', 'UI/UX Design', 'Responsive Design']
		}
	];

	const services = [
		'UI/UX Design',
		'Fullstack Web Development',
		'Mobile App Development',
		'Database Design',
		'API Integration',
		'Performance Optimization'
	];

	const projects = [
		{
			title: 'E-commerce Platform',
			description:
				'A full-stack e-commerce solution with payment processing, inventory management, and admin dashboard.',
			technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
			liveUrl: '#',
			githubUrl: '#'
		},
		{
			title: 'Task Management App',
			description:
				'Collaborative project management tool with real-time updates, team collaboration, and progress tracking.',
			technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
			liveUrl: '#',
			githubUrl: '#'
		},
		{
			title: 'Analytics Dashboard',
			description:
				'Data visualization dashboard with interactive charts, real-time metrics, and customizable widgets.',
			technologies: ['Svelte', 'D3.js', 'Python', 'FastAPI'],
			liveUrl: '#',
			githubUrl: '#'
		}
	];
</script>

<svelte:head>
	<title>Jordan Clemens - Software Developer</title>
	<meta
		name="description"
		content="Full-stack developer passionate about creating beautiful, functional web applications."
	/>
</svelte:head>

<!-- Hero Section -->
<section
	class="bg-[linear-gradient(rgba(0,0,0,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.02)_1px,transparent_1px)] bg-[length:40px_40px] py-20 lg:py-32"
>
	<div class="container mx-auto px-6">
		<div class="max-w-4xl">
			<h1 class="mb-6 text-4xl font-bold text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
				Hey, I'm Jordan ✨
				<span class="block text-gray-600 dark:text-gray-400">A Software Developer</span>
			</h1>

			<p
				class="mb-12 max-w-3xl text-xl leading-relaxed text-gray-600 md:text-2xl dark:text-gray-400"
			>
				A fullstack developer with solid foundations in design, passionate about crafting seamless
				user experiences. I thrive at the intersection of creativity and functionality.
			</p>

			<!-- CTA Buttons -->
			<div class="mb-16 flex flex-wrap gap-4">
				<a
					href="/contact"
					class="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
				>
					Contact Me
				</a>
				<a
					href="/projects"
					class="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
				>
					View Projects
				</a>
			</div>

			<!-- Social Links -->
			<div class="flex gap-4">
				{#each [{ icon: Github, href: 'https://github.com', label: 'GitHub' }, { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }, { icon: Mail, href: 'mailto:jordan@example.com', label: 'Email' }] as social}
					<a
						href={social.href}
						class="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
						aria-label={social.label}
						target="_blank"
						rel="noopener noreferrer"
					>
						<svelte:component this={social.icon} class="h-6 w-6" />
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Building Digital Experiences -->
<section class="border-t border-b border-gray-200 bg-gray-50 py-20 dark:bg-gray-800/50">
	<div class="container mx-auto px-6">
		<div class="max-w-4xl">
			<h2 class="mb-8 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl dark:text-white">
				Building Digital Experiences
			</h2>
			<p class="mb-12 text-xl leading-relaxed text-gray-600 dark:text-gray-400">
				I specialize in creating stunning user interfaces and developing high-quality applications
				that stand out.
			</p>
		</div>
	</div>
</section>

<!-- What I can do -->
<section class="py-20">
	<div class="container mx-auto px-6">
		<div class="grid items-start gap-16 lg:grid-cols-2">
			<div>
				<h2 class="mb-8 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
					What I can do
				</h2>
				<p class="mb-8 text-lg text-gray-600 dark:text-gray-400">
					I can help develop solutions that will help you grow your business:
				</p>

				<ul class="space-y-4">
					{#each services as service}
						<li class="flex items-center text-gray-700 dark:text-gray-300">
							<div class="mr-4 h-2 w-2 rounded-full bg-gray-900 dark:bg-white"></div>
							{service}
						</li>
					{/each}
				</ul>
			</div>

			<div
				class="flex h-80 items-center justify-center rounded-2xl bg-gray-100 p-8 dark:bg-gray-800"
			>
				<div class="text-center text-gray-500 dark:text-gray-400">
					<div
						class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700"
					>
						<span class="text-2xl">🚀</span>
					</div>
					<p>Placeholder for image/illustration</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Tools I Use -->
<section class="bg-gray-50 py-20 dark:bg-gray-900/50">
	<div class="container mx-auto px-6">
		<div class="grid items-start gap-16 lg:grid-cols-2">
			<div
				class="flex h-80 items-center justify-center rounded-2xl bg-gray-100 p-8 dark:bg-gray-800"
			>
				<div class="text-center text-gray-500 dark:text-gray-400">
					<div
						class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700"
					>
						<span class="text-2xl">⚡</span>
					</div>
					<p>Placeholder for image/illustration</p>
				</div>
			</div>

			<div>
				<h2 class="mb-8 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
					Tools I Use
				</h2>
				<p class="mb-8 text-lg text-gray-600 dark:text-gray-400">
					I use the latest tools and technologies to build functional and scalable products:
				</p>

				<div class="space-y-6">
					{#each skills as skill}
						<div>
							<h3 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
								{skill.category}:
							</h3>
							<p class="text-gray-600 dark:text-gray-400">
								{skill.technologies.join(', ')}
							</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Featured Projects -->
<section class="py-20">
	<div class="container mx-auto px-6">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
				Featured Projects
			</h2>
			<p class="text-lg text-gray-600 dark:text-gray-400">A selection of my recent work</p>
		</div>

		<div class="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each projects as project}
				<div
					class="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
				>
					<!-- Project Image Placeholder -->
					<div class="flex h-48 items-center justify-center bg-gray-100 dark:bg-gray-700">
						<div class="text-center text-gray-500 dark:text-gray-400">
							<div
								class="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-600"
							>
								<span class="text-xl">📱</span>
							</div>
							<p class="text-sm">Project Screenshot</p>
						</div>
					</div>

					<div class="p-6">
						<h3 class="mb-3 text-xl font-bold text-gray-900 dark:text-white">
							{project.title}
						</h3>
						<p class="mb-4 text-sm text-gray-600 dark:text-gray-400">
							{project.description}
						</p>

						<!-- Tech Stack -->
						<div class="mb-4 flex flex-wrap gap-2">
							{#each project.technologies as tech}
								<span
									class="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300"
								>
									{tech}
								</span>
							{/each}
						</div>

						<!-- Links -->
						<div class="flex gap-3">
							<a
								href={project.liveUrl}
								class="inline-flex items-center gap-1 text-sm text-gray-900 transition-colors hover:text-gray-600 dark:text-white dark:hover:text-gray-300"
							>
								<ExternalLink class="h-4 w-4" />
								Live
							</a>
							<a
								href={project.githubUrl}
								class="inline-flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
							>
								<Github class="h-4 w-4" />
								Code
							</a>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<div class="text-center">
			<a
				href="/projects"
				class="inline-flex items-center gap-2 font-medium text-gray-900 transition-colors hover:text-gray-600 dark:text-white dark:hover:text-gray-300"
			>
				View All Projects
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>

<!-- Contact CTA -->
<section class="bg-gray-50 py-20 dark:bg-gray-900/50">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-4xl text-center">
			<h2 class="mb-6 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl dark:text-white">
				Bringing your ideas to life.
			</h2>
			<p class="mb-8 text-xl text-gray-600 dark:text-gray-400">
				Let's turn your vision into reality
			</p>
			<p class="mb-12 text-lg text-gray-600 dark:text-gray-400">
				Have a project in mind or just want to chat? Let's connect!
			</p>

			<a
				href="/contact"
				class="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
			>
				Get In Touch
				<ArrowRight class="h-5 w-5" />
			</a>
		</div>
	</div>
</section>
