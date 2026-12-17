<script lang="ts">
	import { website } from '$lib/info';

	export let title: string;
	export let description: string;
	export let path = '';
	export let keywords = '';
	export let author = '';
	export let image = 'none';
	export let type: 'website' | 'article' = 'website';

	const defaultImage = 'images/og-default.png';

	$: url = `${website}${path}`;
	$: imageUrl = `${website}/${!image || image === 'none' ? defaultImage : image.replace(/^\//, '')}`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if keywords}<meta name="keywords" content={keywords} />{/if}
	{#if author}<meta name="author" content={author} />{/if}
	<link rel="canonical" href={url} />

	<meta property="og:url" content={url} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
</svelte:head>
