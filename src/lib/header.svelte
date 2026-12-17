<script lang="ts">
	import { page } from '$app/stores';
	import ThemeToggle from '$lib/theme-toggle.svelte';

	const links = [
		{ href: '/', label: 'home' },
		{ href: '/bytes', label: 'bytes' },
		{ href: '/notes', label: 'notes' },
		{ href: '/talks', label: 'talks' },
		{ href: '/projects', label: 'projects' },
		{ href: '/tags', label: 'tags' }
	];

	const isCurrent = (pathname: string, href: string) =>
		href === '/' ? pathname === '/' : pathname.startsWith(href);
</script>

<header class="flex flex-wrap justify-between items-center gap-x-4 py-4">
	<a href="/">roopeshsn</a>
	<nav aria-label="Main">
		<ul class="flex flex-wrap gap-x-4">
			{#each links as { href, label } (href)}
				{@const current = isCurrent($page.url.pathname, href)}
				<li>
					<a {href} class:underline={current} aria-current={current ? 'page' : undefined}>{label}</a
					>
				</li>
			{/each}
			<li><ThemeToggle /></li>
		</ul>
	</nav>
</header>
