<script lang="ts">
	import Byte from '$lib/byte.svelte';
	import Seo from '$lib/seo.svelte';
	import { formatDate } from '../../../utils/content';
	export let data;
</script>

<Seo
	title="Tagged: {data.label}"
	description="Bytes, notes and talks tagged {data.label}"
	path="/tags/{data.slug}"
	keywords={data.label}
/>

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Tagged: {data.label}</h1>
	<p class="text-gray-600 dark:text-gray-400">
		<a href="/tags" class="hover:underline">All tags</a>
	</p>
	<ul class="mt-4">
		{#each data.entries as entry (entry.path)}
			<li
				class="px-4 py-4 mb-2 rounded-md border-2 border-gray-200 dark:border-gray-800 border-solid hover:shadow"
			>
				<Byte
					path={entry.path}
					title={entry.meta.title}
					summary={entry.meta.summary}
					createdAt={formatDate(entry.meta.createdAt)}
				/>
			</li>
		{/each}
	</ul>
</div>
