<script lang="ts">
	import Talk from '$lib/talk.svelte';
	import Seo from '$lib/seo.svelte';
	import { formatDate } from '../../utils/content';
	export let data;
</script>

<Seo title="Talks" description="Talks by Roopesh Saravanan" path="/talks" keywords="talks" />

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Talks</h1>
	<p class="text-gray-600 dark:text-gray-400">Talks I gave.</p>
	<ul class="mt-4">
		{#each data.res as talk (talk.path)}
			<li
				class="px-4 py-4 mb-2 rounded-md border-2 border-gray-200 dark:border-gray-800 border-solid hover:shadow"
			>
				<Talk
					path={talk.path}
					title={talk.meta.title}
					summary={talk.meta.summary}
					createdAt={formatDate(talk.meta.createdAt)}
				/>
			</li>
		{/each}
	</ul>
</div>
