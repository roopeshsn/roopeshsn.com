<script lang="ts">
	import Byte from '$lib/byte.svelte';
	import Seo from '$lib/seo.svelte';
	import { formatDate } from '../../utils/content';
	export let data;

	const description =
		'Bytes are a shorter form of a blog post that is not boring, clear, and concise.';
</script>

<Seo title="Bytes" {description} path="/bytes" keywords="bytes" />

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Bytes</h1>
	<p class="text-gray-600 dark:text-gray-400">
		{description} Also I write on
		<a
			href="https://roopesh.hashnode.dev/"
			target="_blank"
			rel="noopener noreferrer"
			class="text-blue-900 dark:text-blue-300 underline">Hashnode</a
		>.
	</p>
	<ul class="mt-4">
		{#each data.res as byte (byte.path)}
			<li
				class="px-4 py-4 mb-2 rounded-md border-2 border-gray-200 dark:border-gray-800 border-solid hover:shadow"
			>
				<Byte
					path={byte.path}
					title={byte.meta.title}
					summary={byte.meta.summary}
					createdAt={formatDate(byte.meta.createdAt)}
				/>
			</li>
		{/each}
	</ul>
</div>
