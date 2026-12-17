<script lang="ts">
	import Note from '$lib/note.svelte';
	import Seo from '$lib/seo.svelte';
	import { formatDate } from '../../utils/content';
	export let data;
</script>

<Seo title="Notes" description="Notes are rough and short" path="/notes" keywords="notes" />

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Notes</h1>
	<p class="text-gray-600 dark:text-gray-400">Notes are rough and short</p>
	<ul class="mt-4">
		{#each data.res as note (note.path)}
			<li
				class="px-4 py-4 mb-2 rounded-md border-2 border-gray-200 dark:border-gray-800 border-solid hover:shadow"
			>
				<Note
					path={note.path}
					title={note.meta.title}
					summary={note.meta.summary}
					createdAt={formatDate(note.meta.createdAt)}
				/>
			</li>
		{/each}
	</ul>
</div>
