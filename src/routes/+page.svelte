<script lang="ts">
	import Byte from '$lib/byte.svelte';
	import Seo from '$lib/seo.svelte';
	import TamilKingdoms from '$lib/tamil-kingdoms.svelte';
	import { website, name } from '$lib/info';
	import { formatDate } from '../utils/content';
	export let data;

	const personLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name,
		url: website,
		sameAs: ['https://github.com/roopeshsn', 'https://linkedin.com/in/roopeshsn']
	});
</script>

<Seo
	title="roopeshsn.com"
	description="Roopesh Saravanan's portfolio and blog"
	path=""
	keywords="roopeshsn, roopesh saravanan, roopesh, portfolio, blog, bytes"
/>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD is serialized and static -->
	{@html `<script type="application/ld+json">${personLd}</script>`}
</svelte:head>

<div>
	<div class="mt-8">
		<h1 class="text-xl md:text-2xl">Welcome to one of my leased spaces on the Internet!</h1>
		<div class="mx-auto mt-6 max-w-xl text-gray-700 dark:text-gray-300">
			<TamilKingdoms />
		</div>
		<div class="mt-4 space-y-4">
			<p>
				Hi! My full name is Roopesh Saravanan. Saravanan is my father's name. As I grow up, many of
				the education and government documentations require filling in a last name, which I don't
				have. So I included my father's name as my last name.
			</p>
			<p>
				I am from Tamil Nadu, and most of them here do the same thing because the
				previous-to-previous generation had a thought that the caste system can be abolished by not
				including it as their surname. It's been more than 60 years, but still caste-related
				violence and honor killing are still practiced.
			</p>
			<p>
				Coming back to my bio, I work as a Software Engineer at F5 Networks. Previously I worked at
				Arista and Cisco.
			</p>
			<p>
				Find me on <a
					href="https://github.com/roopeshsn"
					class="text-blue-900 dark:text-blue-300 underline"
					target="_blank"
					rel="noopener noreferrer">GitHub</a
				>
				and
				<a
					href="https://linkedin.com/in/roopeshsn"
					class="text-blue-900 dark:text-blue-300 underline"
					target="_blank"
					rel="noopener noreferrer">LinkedIn</a
				>. Or send me a message through the
				<a href="/contact" class="text-blue-900 dark:text-blue-300 underline">contact form</a>.
			</p>
		</div>
	</div>

	<div class="mt-8">
		<h2 class="text-xl md:text-xl">Recent Bytes</h2>
		<p class="text-gray-600 dark:text-gray-400">
			Bytes are a shorter form of a blog post that is not boring, clear, and concise.
		</p>
		<ul class="my-4">
			{#each data.recentBytes as byte (byte.path)}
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
		<div class="flex justify-end items-center">
			<a class="text-gray-600 dark:text-gray-400 text-sm hover:underline" href="/bytes">More...</a>
		</div>
	</div>
</div>
