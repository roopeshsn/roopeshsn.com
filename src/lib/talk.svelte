<script lang="ts">
	export let path: string;
	export let title: string;
	export let summary: string;
	export let createdAt: string;
</script>

<header class="text-lg">
	<a href="/{path}">
		{title}
	</a>
</header>
<p class="text-gray-600 dark:text-gray-400">{summary}</p>
<footer class="text-gray-600 dark:text-gray-400 text-sm">Published on {createdAt}</footer>
