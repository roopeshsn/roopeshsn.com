<script lang="ts">
	function toggle() {
		const dark = document.documentElement.classList.toggle('dark');
		try {
			localStorage.setItem('theme', dark ? 'dark' : 'light');
		} catch {
			// Storage can be blocked; the choice then lasts for this page view only.
		}
	}
</script>

<!-- Icons are switched by CSS so the prerendered HTML is correct before hydration. -->
<button
	type="button"
	on:click={toggle}
	class="inline-flex items-center rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
	aria-label="Toggle light and dark mode"
	title="Toggle light and dark mode"
>
	<svg
		class="h-5 w-5 dark:hidden"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
	</svg>
	<svg
		class="hidden h-5 w-5 dark:block"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="4" />
		<path
			d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
		/>
	</svg>
</button>
