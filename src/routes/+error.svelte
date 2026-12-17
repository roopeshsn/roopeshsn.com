<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">{$page.status}</h1>
	<p class="text-gray-600 dark:text-gray-400">{$page.error?.message}</p>
	<p class="mt-4">
		<a href="/" class="text-blue-900 dark:text-blue-300 underline">Back to home</a>
	</p>
</div>
