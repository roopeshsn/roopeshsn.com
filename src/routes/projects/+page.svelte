<script lang="ts">
	import Seo from '$lib/seo.svelte';
	import { github } from '$lib/info';
	import { projects } from '$lib/projects';
</script>

<Seo
	title="Projects"
	description="Projects by Roopesh Saravanan"
	path="/projects"
	keywords="projects, open source, networking, bgp, go, c++"
/>

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Projects</h1>
	<p class="text-gray-600 dark:text-gray-400">
		A few things I've built. More on
		<a
			href="https://github.com/{github}"
			target="_blank"
			rel="noopener noreferrer"
			class="text-blue-900 dark:text-blue-300 underline">GitHub</a
		>.
	</p>

	<ul class="mt-4">
		{#each projects as project (project.url)}
			<li
				class="px-4 py-4 mb-2 rounded-md border-2 border-gray-200 dark:border-gray-800 border-solid hover:shadow"
			>
				<header class="text-lg">
					<a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
				</header>
				<p class="text-gray-600 dark:text-gray-400">{project.description}</p>
				{#if project.language || project.demo}
					<footer class="text-gray-600 dark:text-gray-400 text-sm">
						{project.language ?? ''}
						{#if project.demo}
							{#if project.language}&middot;{/if}
							<a
								href={project.demo}
								target="_blank"
								rel="noopener noreferrer"
								class="text-blue-900 dark:text-blue-300 underline">Live demo</a
							>
						{/if}
					</footer>
				{/if}
			</li>
		{/each}
	</ul>
</div>
