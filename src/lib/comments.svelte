<script lang="ts">
	import { onMount } from 'svelte';
	import { giscus } from '$lib/info';

	// Leave empty to map each page to its own thread by URL path; set it to share one thread.
	export let term = '';

	const ORIGIN = 'https://giscus.app';
	const theme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

	let container: HTMLDivElement;
	let loaded = false;

	function load() {
		if (loaded) return;
		loaded = true;

		const script = document.createElement('script');
		script.src = `${ORIGIN}/client.js`;
		script.async = true;
		script.crossOrigin = 'anonymous';
		const attrs: Record<string, string> = {
			repo: giscus.repo,
			'repo-id': giscus.repoId,
			category: giscus.category,
			'category-id': giscus.categoryId,
			mapping: term ? 'specific' : 'pathname',
			...(term ? { term } : {}),
			strict: '1',
			'reactions-enabled': '1',
			'emit-metadata': '0',
			'input-position': 'top',
			theme: theme(),
			lang: 'en',
			loading: 'lazy'
		};
		for (const [key, value] of Object.entries(attrs)) script.setAttribute(`data-${key}`, value);
		// eslint-disable-next-line svelte/no-dom-manipulating -- Giscus injects into this empty div; Svelte renders nothing in it
		container.append(script);
	}

	// Keeps the embed in sync when the reader flips the site's theme toggle.
	function syncTheme() {
		const frame = container.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
		frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, ORIGIN);
	}

	onMount(() => {
		if (!giscus.categoryId) return;

		// Load only when the reader nears the section so the script never delays the article.
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					observer.disconnect();
					load();
				}
			},
			{ rootMargin: '400px' }
		);
		observer.observe(container);

		const themeObserver = new MutationObserver(syncTheme);
		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['class']
		});

		return () => {
			observer.disconnect();
			themeObserver.disconnect();
		};
	});
</script>

{#if giscus.categoryId}
	<section aria-label="Comments" class="mt-12">
		<div bind:this={container} class="giscus"></div>
		<noscript>Enable JavaScript to view and post comments.</noscript>
	</section>
{/if}
