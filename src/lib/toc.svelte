<script lang="ts">
	import { afterNavigate } from '$app/navigation';

	export let items: { id: string; text: string; depth: number }[];
	export let showTitle = true;

	let active = '';

	// Active heading is the last one whose top has scrolled past this offset.
	const OFFSET = 120;

	function update() {
		const viewport = window.innerHeight;
		const remaining =
			document.documentElement.scrollHeight - viewport - Math.max(window.scrollY, 0);

		// Short final sections can never scroll up to OFFSET, so over the last screenful
		// the threshold grows until it reaches the viewport bottom at the end of the page.
		const progress = remaining < viewport ? 1 - Math.max(remaining, 0) / viewport : 0;
		const threshold = OFFSET + (viewport - OFFSET) * progress;

		let current = '';
		for (const { id } of items) {
			const el = document.getElementById(id);
			if (el && el.getBoundingClientRect().top <= threshold) current = id;
		}
		active = current;
	}

	let frame = 0;
	function onScroll() {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(update);
	}

	afterNavigate(update);
</script>

<svelte:window on:scroll|passive={onScroll} on:resize={onScroll} />

<nav aria-label="On this page" class="text-sm">
	{#if showTitle}<p class="mb-2 font-medium">On this page</p>{/if}
	<ul class="border-l border-gray-200 dark:border-gray-800">
		{#each items as item (item.id)}
			<li>
				<a
					href="#{item.id}"
					aria-current={active === item.id ? 'location' : undefined}
					class="-ml-px block border-l py-0.5 hover:text-gray-900 dark:hover:text-gray-100 {item.depth ===
					3
						? 'pl-6'
						: 'pl-3'} {active === item.id
						? 'border-blue-900 font-medium text-gray-900 dark:border-blue-300 dark:text-gray-100'
						: 'border-transparent text-gray-600 dark:text-gray-400'}">{item.text}</a
				>
			</li>
		{/each}
	</ul>
</nav>
