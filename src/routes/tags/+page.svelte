<script lang="ts">
	import Seo from '$lib/seo.svelte';
	export let data;
</script>

<Seo title="Tags" description="Browse bytes, notes and talks by tag" path="/tags" keywords="tags" />

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Tags</h1>
	<ul class="mt-4 flex flex-wrap gap-2">
		{#each data.tags as tag (tag.slug)}
			<li>
				<a
					href="/tags/{tag.slug}"
					class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 text-sm font-medium px-2.5 py-0.5 rounded hover:underline"
					>{tag.label} ({tag.count})</a
				>
			</li>
		{/each}
	</ul>
</div>
