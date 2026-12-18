<script lang="ts">
	import Seo from '$lib/seo.svelte';
	import { web3forms, email, github, linkedin } from '$lib/info';

	type Status = 'idle' | 'sending' | 'success' | 'error';

	let status: Status = 'idle';
	let errorMessage = '';
	let form: HTMLFormElement;

	const ENDPOINT = 'https://api.web3forms.com/submit';

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'sending') return;

		const data = new FormData(form);
		status = 'sending';
		errorMessage = '';

		try {
			const response = await fetch(ENDPOINT, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: web3forms.accessKey,
					subject: 'New message from roopeshsn.com',
					from_name: data.get('name'),
					name: data.get('name'),
					email: data.get('email'),
					message: data.get('message'),
					botcheck: data.get('botcheck') === 'on'
				})
			});
			const result = await response.json().catch(() => null);

			if (response.ok && result?.success) {
				status = 'success';
				form.reset();
			} else {
				status = 'error';
				errorMessage =
					response.status === 429
						? 'Too many messages right now. Please try again in a bit.'
						: 'Something went wrong while sending. Please try again.';
			}
		} catch {
			status = 'error';
			errorMessage = 'Could not reach the server. Check your connection and try again.';
		}
	}

	const field =
		'mt-1 block w-full rounded-md border-2 border-gray-200 dark:border-gray-800 bg-transparent px-3 py-2 focus:border-blue-900 dark:focus:border-blue-300 focus:outline-none';
	const link = 'text-blue-900 dark:text-blue-300 underline';
</script>

<Seo
	title="Contact"
	description="Get in touch with Roopesh Saravanan"
	path="/contact"
	keywords="contact"
/>

<div class="mt-8">
	<h1 class="text-xl md:text-2xl">Contact</h1>
	<p class="text-gray-600 dark:text-gray-400">
		Have a question, a correction for one of my posts, or want to say hi? Send me a message.
	</p>
	<p class="mt-2 text-gray-600 dark:text-gray-400">
		Prefer email? Write to <a href="mailto:{email}" class={link}>{email}</a>.
	</p>

	{#if web3forms.accessKey}
		{#if status === 'success'}
			<div
				role="status"
				class="mt-6 rounded-md border-2 border-gray-200 dark:border-gray-800 px-4 py-4"
			>
				<p class="font-medium">Thanks, your message is on its way.</p>
				<p class="text-gray-600 dark:text-gray-400">I'll get back to you as soon as I can.</p>
				<button type="button" class={link} on:click={() => (status = 'idle')}>
					Send another message
				</button>
			</div>
		{:else}
			<form bind:this={form} on:submit={submit} class="mt-6 grid gap-4" novalidate={false}>
				<div>
					<label for="name" class="font-medium">Name</label>
					<input
						id="name"
						name="name"
						type="text"
						required
						maxlength="100"
						autocomplete="name"
						class={field}
					/>
				</div>
				<div>
					<label for="email" class="font-medium">Email</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						maxlength="200"
						autocomplete="email"
						class={field}
					/>
				</div>
				<div>
					<label for="message" class="font-medium">Message</label>
					<textarea
						id="message"
						name="message"
						required
						minlength="10"
						maxlength="5000"
						rows="6"
						class={field}
					></textarea>
				</div>

				<!-- Honeypot: hidden from people, but bots tend to tick it. -->
				<input
					type="checkbox"
					name="botcheck"
					tabindex="-1"
					autocomplete="off"
					aria-hidden="true"
					style="display: none"
				/>

				<div>
					<button
						type="submit"
						disabled={status === 'sending'}
						class="rounded-md border-2 border-gray-200 dark:border-gray-800 px-4 py-2 hover:shadow disabled:opacity-60"
					>
						{status === 'sending' ? 'Sending…' : 'Send message'}
					</button>
				</div>

				<p role="alert" class="text-red-700 dark:text-red-400" hidden={status !== 'error'}>
					{errorMessage}
				</p>
			</form>
		{/if}
	{:else}
		<p class="mt-6 text-gray-600 dark:text-gray-400">
			The contact form isn't available right now. You can reach me on
			<a href="https://github.com/{github}" target="_blank" rel="noopener noreferrer" class={link}
				>GitHub</a
			>
			or
			<a
				href="https://linkedin.com/in/{linkedin}"
				target="_blank"
				rel="noopener noreferrer"
				class={link}>LinkedIn</a
			>.
		</p>
	{/if}
</div>
