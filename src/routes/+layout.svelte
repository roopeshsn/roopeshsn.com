<script>
	import '../app.css';
	import Header from '$lib/header.svelte';
	import Footer from '$lib/footer.svelte';
</script>

<svelte:head>
	<link rel="alternate" type="application/rss+xml" title="roopeshsn.com" href="/rss.xml" />
</svelte:head>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:absolute focus:bg-white dark:focus:bg-gray-950 focus:p-2 focus:underline"
	>Skip to content</a
>
<div class="container mx-auto px-4 sm:px-0">
	<Header />
	<main id="main">
		<slot />
	</main>
	<Footer />
</div>
