<script lang="ts">
	import { page } from '$app/stores';
	import { website, name } from '$lib/info';
	import { formatDate, tagSlug } from '../utils/content';
	import Seo from '$lib/seo.svelte';
	import Toc from '$lib/toc.svelte';
	import Comments from '$lib/comments.svelte';
	import type { Component } from 'svelte';

	export let data: {
		title: string;
		summary: string;
		author?: string;
		image: string;
		tags: string[];
		createdAt: string;
		updatedAt: string;
		readingTime?: number;
		toc: { id: string; text: string; depth: number }[];
		content: Component;
	};

	let tocOpen = false;

	function closeOnLink(event: MouseEvent) {
		if ((event.target as HTMLElement).closest('a')) tocOpen = false;
	}

	$: jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: data.title,
		description: data.summary,
		datePublished: data.createdAt,
		dateModified: data.updatedAt,
		author: { '@type': 'Person', name: data.author || name },
		mainEntityOfPage: `${website}${$page.url.pathname}`
	}).replace(/</g, '\\u003c');
</script>

<Seo
	title={data.title}
	description={data.summary}
	path={$page.url.pathname}
	keywords={data.tags.join(', ')}
	author={data.author}
	image={data.image}
	type="article"
/>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD is serialized and `<` is escaped -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="relative">
	{#if data.toc.length > 1}
		<!-- Left margin on wide screens; smaller screens get the collapsible block in the article. -->
		<aside class="absolute right-full top-0 mr-8 hidden h-full w-48 xl:block">
			<div class="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
				<Toc items={data.toc} />
			</div>
		</aside>
	{/if}
	<article
		class="prose dark:prose-invert w-full max-w-full mt-8 prose-headings:font-medium [&_:is(h2,h3,h4)>a]:font-[inherit] [&_:is(h2,h3,h4)>a]:no-underline [&_:is(h2,h3,h4)>a:hover]:underline"
	>
		<h1 class="text-xl md:text-2xl lg:text-3xl">{data.title}</h1>
		<p class="text-sm text-gray-500 dark:text-gray-400">
			Published: <time datetime={data.createdAt}>{formatDate(data.createdAt)}</time>
			{#if data.readingTime}&middot; {data.readingTime} min read{/if}
		</p>
		{#if data.toc.length > 1}
			<details
				bind:open={tocOpen}
				class="not-prose xl:hidden mt-4 rounded-md border-2 border-gray-200 dark:border-gray-800 px-4 py-2"
			>
				<summary class="cursor-pointer text-sm font-medium">On this page</summary>
				<!-- svelte-ignore a11y-click-events-have-key-events, a11y-no-static-element-interactions -->
				<div class="mt-2 max-h-64 overflow-y-auto" on:click={closeOnLink}>
					<Toc items={data.toc} showTitle={false} />
				</div>
			</details>
		{/if}
		<div class="mt-4">
			<svelte:component this={data.content} />
		</div>
		<div class="text-sm text-gray-500 dark:text-gray-400">
			Last updated: <time datetime={data.updatedAt}>{formatDate(data.updatedAt)}</time>
		</div>
		<div class="mt-4">
			{#each data.tags as tag (tag)}
				<a
					href="/tags/{tagSlug(tag)}"
					class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 text-xs font-medium mr-2 px-2.5 py-0.5 rounded no-underline hover:underline"
					>{tag}</a
				>
			{/each}
		</div>
	</article>
	<!-- Keyed so moving between posts remounts the embed on the new page's thread. -->
	{#key $page.url.pathname}
		<Comments />
	{/key}
</div>
