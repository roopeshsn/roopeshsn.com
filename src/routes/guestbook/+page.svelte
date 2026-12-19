<script lang="ts">
	import Seo from '$lib/seo.svelte';
	import Comments from '$lib/comments.svelte';
</script>

<Seo
	title="Guestbook"
	description="Leave a note on Roopesh Saravanan's guestbook"
	path="/guestbook"
	keywords="guestbook"
/>

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Guestbook</h1>
	<p class="text-gray-600 dark:text-gray-400">
		How's the site? What should I write about next? Leave a note below. Comments are shared with
		everyone, and you need a GitHub account to post.
	</p>
	<p class="mt-2 text-gray-600 dark:text-gray-400">
		No GitHub account? Use the <a href="/contact" class="text-blue-900 dark:text-blue-300 underline"
			>contact form</a
		> instead.
	</p>

	<Comments term="guestbook" />
</div>
