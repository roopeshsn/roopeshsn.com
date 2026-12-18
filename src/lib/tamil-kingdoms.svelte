<script lang="ts">
	import { onMount } from 'svelte';
	import { createSound, type Kingdom } from '$lib/sound';

	const sound = createSound();
	let soundOn = false;

	// The click is the user gesture that lets the browser start audio; hover alone cannot.
	async function toggleSound() {
		if (soundOn) {
			sound.disable();
			soundOn = false;
		} else {
			soundOn = await sound.enable();
		}
	}

	const hear = (kingdom: Kingdom) => () => {
		if (soundOn) sound.play(kingdom);
	};
	const quiet = () => sound.stop();

	onMount(() => () => sound.close());

	// One wave is 9 units wide, so drifting by exactly 9 makes the loop seamless.
	// The lines start and end outside the viewBox so the drift never exposes a gap.
	const wave = (x: number, y: number) => `M${x} ${y}q4.5 -3 9 0${'t9 0'.repeat(70)}`;
	const waveA = wave(-18, 216);
	const waveB = wave(-13.5, 229);
</script>

<div>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 600 252"
		role="img"
		aria-label="Line drawing of the Tamil kingdoms: a Chera trading ship before the Western Ghats, a Chola temple tower with a lingam and a hanging bell in its doorway, and Pandya pearl-fishing boats on the coast"
		class="h-auto w-full"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<g class="k" on:pointerenter={hear('chera')} on:pointerleave={quiet}>
			<rect class="hit" x="0" y="0" width="222" height="252" />
			<path d="M0 150L26 112L48 132L78 84L106 126L134 100L162 134L192 108L222 160" opacity="0.45" />
			<path d="M0 166L34 134L64 154L98 112L132 150L168 128L204 156L226 168" opacity="0.8" />
			<g class="bob slow">
				<path d="M118.3 189.3V107.4" />
				<path d="M118.3 107.4L135.1 113.7L118.3 120Z" class="s" />
				<path
					d="M84.7 126.3Q118.3 136.8 151.9 126.3L147.7 178.8Q118.3 187.2 88.9 178.8Z"
					class="s"
				/>
				<path d="M101.5 132.6V183M135.1 132.6V183" opacity=".6" />
				<path d="M61.6 189.3Q67.9 213.45 97.3 215.55H141.4Q162.4 211.35 175 185.1Z" class="s" />
				<path d="M70 199.8Q99.4 206.1 166.6 196.65" opacity=".6" />
			</g>
		</g>
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<g class="k" on:pointerenter={hear('chola')} on:pointerleave={quiet}>
			<rect class="hit" x="222" y="0" width="156" height="252" />
			<rect x="222" y="186" width="27.16" height="18" class="s" />
			<path d="M222 191H249.16" opacity=".6" />
			<rect x="222" y="183" width="27.16" height="3" class="s" />
			<path d="M228 183l3 -5l3 5" />
			<rect x="350.84" y="186" width="27.16" height="18" class="s" />
			<path d="M350.84 191H378" opacity=".6" />
			<rect x="350.84" y="183" width="27.16" height="3" class="s" />
			<path d="M356.84 183l3 -5l3 5" />
			<rect x="249.16" y="195.8" width="101.68" height="8.2" class="s" />
			<rect x="257.36" y="164.64" width="85.28" height="31.16" class="s" />
			<path d="M288.52 195.8V181.04a11.48 11.48 0 0 1 22.96 0V195.8" />
			<!-- Thinner strokes: these details are only a few units wide. -->
			<g stroke-width="1.4">
				<path d="M293 195.8L294.2 192.6H305.8L307 195.8" />
				<path d="M297 192.6V187a3 3 0 0 1 6 0V192.6" />
			</g>
			<g class="bell" stroke-width="1.1">
				<path d="M300 169.6V171.6" />
				<path d="M298.7 171.6H301.3Q303.3 172.2 303.9 175.9H296.1Q296.7 172.2 298.7 171.6Z" />
				<circle cx="300" cy="177" r="0.7" fill="currentColor" stroke="none" />
			</g>
			<rect x="254.9" y="149.06" width="90.2" height="15.58" class="s" />
			<rect x="251.62" y="146.6" width="96.76" height="2.46" class="s" />
			<path d="M265.33 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<path d="M278.21 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<path d="M291.1 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<path d="M303.98 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<path d="M316.87 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<path d="M329.75 162.18V155.62a2.46 2.46 0 0 1 4.92 0V162.18" opacity=".7" />
			<rect x="260.64" y="132.66" width="78.72" height="13.94" class="s" />
			<rect x="257.36" y="130.2" width="85.28" height="2.46" class="s" />
			<path d="M271.3 144.14V139.22a2.46 2.46 0 0 1 4.92 0V144.14" opacity=".7" />
			<path d="M284.42 144.14V139.22a2.46 2.46 0 0 1 4.92 0V144.14" opacity=".7" />
			<path d="M297.54 144.14V139.22a2.46 2.46 0 0 1 4.92 0V144.14" opacity=".7" />
			<path d="M310.66 144.14V139.22a2.46 2.46 0 0 1 4.92 0V144.14" opacity=".7" />
			<path d="M323.78 144.14V139.22a2.46 2.46 0 0 1 4.92 0V144.14" opacity=".7" />
			<rect x="265.56" y="117.08" width="68.88" height="13.12" class="s" />
			<rect x="262.28" y="114.62" width="75.44" height="2.46" class="s" />
			<path d="M276.88 127.74V123.64a2.46 2.46 0 0 1 4.92 0V127.74" opacity=".7" />
			<path d="M290.65 127.74V123.64a2.46 2.46 0 0 1 4.92 0V127.74" opacity=".7" />
			<path d="M304.43 127.74V123.64a2.46 2.46 0 0 1 4.92 0V127.74" opacity=".7" />
			<path d="M318.2 127.74V123.64a2.46 2.46 0 0 1 4.92 0V127.74" opacity=".7" />
			<rect x="270.48" y="102.32" width="59.04" height="12.3" class="s" />
			<rect x="267.2" y="99.86" width="65.6" height="2.46" class="s" />
			<path d="M279.83 112.16V108.88a2.46 2.46 0 0 1 4.92 0V112.16" opacity=".7" />
			<path d="M291.64 112.16V108.88a2.46 2.46 0 0 1 4.92 0V112.16" opacity=".7" />
			<path d="M303.44 112.16V108.88a2.46 2.46 0 0 1 4.92 0V112.16" opacity=".7" />
			<path d="M315.25 112.16V108.88a2.46 2.46 0 0 1 4.92 0V112.16" opacity=".7" />
			<rect x="274.99" y="88.38" width="50.02" height="11.48" class="s" />
			<rect x="271.71" y="85.92" width="56.58" height="2.46" class="s" />
			<path d="M285.04 97.4V94.94a2.46 2.46 0 0 1 4.92 0V97.4" opacity=".7" />
			<path d="M297.54 97.4V94.94a2.46 2.46 0 0 1 4.92 0V97.4" opacity=".7" />
			<path d="M310.05 97.4V94.94a2.46 2.46 0 0 1 4.92 0V97.4" opacity=".7" />
			<rect x="279.09" y="75.26" width="41.82" height="10.66" class="s" />
			<rect x="275.81" y="72.8" width="48.38" height="2.46" class="s" />
			<path d="M287.08 83.46V81.82a2.46 2.46 0 0 1 4.92 0V83.46" opacity=".7" />
			<path d="M297.54 83.46V81.82a2.46 2.46 0 0 1 4.92 0V83.46" opacity=".7" />
			<path d="M308 83.46V81.82a2.46 2.46 0 0 1 4.92 0V83.46" opacity=".7" />
			<rect x="282.37" y="62.96" width="35.26" height="9.84" class="s" />
			<rect x="279.09" y="60.5" width="41.82" height="2.46" class="s" />
			<path d="M291.66 70.34V69.52a2.46 2.46 0 0 1 4.92 0V70.34" opacity=".7" />
			<path d="M303.42 70.34V69.52a2.46 2.46 0 0 1 4.92 0V70.34" opacity=".7" />
			<path
				d="M281.14 60.5V55.58Q281.14 46.56 290.16 46.56H309.84Q318.86 46.56 318.86 55.58V60.5Z"
				class="s"
			/>
			<path d="M292.62 46.56v-7.38" />
			<ellipse cx="292.62" cy="36.64" rx="2.13" ry="2.67" class="s" />
			<path d="M300 46.56v-12.3" />
			<ellipse cx="300" cy="31.06" rx="2.79" ry="3.48" class="s" />
			<path d="M307.38 46.56v-7.38" />
			<ellipse cx="307.38" cy="36.64" rx="2.13" ry="2.67" class="s" />
		</g>
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<g class="k" on:pointerenter={hear('pandya')} on:pointerleave={quiet}>
			<rect class="hit" x="378" y="0" width="222" height="252" />
			<path d="M380 172L414 160L448 170L484 152L520 168L556 156L600 170" opacity="0.4" />
			<path d="M430 64q4 -5 8 0q4 -5 8 0" opacity=".7" />
			<path d="M464 48q4 -5 8 0q4 -5 8 0" opacity=".7" />
			<path d="M520 72q4 -5 8 0q4 -5 8 0" opacity=".7" />
			<g class="bob">
				<path d="M472.3 190.8V133.3" />
				<path d="M474.6 133.3Q504.5 151.7 520.6 186.2L474.6 185.05Z" class="s" />
				<path d="M430.9 190.8Q435.5 209.2 460.8 210.35H490.7Q506.8 208.05 516 186.2Z" class="s" />
			</g>
			<g class="bob fast">
				<path d="M557.6 183.6V143.6" />
				<path d="M559.2 143.6Q580 156.4 591.2 180.4L559.2 179.6Z" class="s" />
				<path d="M528.8 183.6Q532 196.4 549.6 197.2H570.4Q581.6 195.6 588 180.4Z" class="s" />
			</g>
		</g>
		<g class="sea">
			<path class="wave a" d={waveA} opacity="0.8" />
			<path class="wave b" d={waveB} opacity="0.5" />
		</g>
	</svg>
	<div class="mt-1 flex justify-end">
		<button
			type="button"
			on:click={toggleSound}
			aria-pressed={soundOn}
			aria-label="Play music when hovering the picture"
			title={soundOn ? 'Music on' : 'Music off'}
			class="rounded p-1 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
		>
			<svg
				class="h-4 w-4"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M11 5L6 9H2v6h4l5 4z" />
				{#if soundOn}
					<path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
				{:else}
					<path d="M22 9l-6 6M16 9l6 6" />
				{/if}
			</svg>
		</button>
	</div>
</div>

<style>
	/* Solid fills hide whatever is behind a shape; they must match the page background. */
	.s {
		fill: #ffffff;
	}
	:global(.dark) .s {
		fill: #030712;
	}

	/* Transparent column that keeps a kingdom hovered while the pointer is between its lines. */
	.hit {
		fill: transparent;
		stroke: none;
	}
	.sea {
		pointer-events: none;
	}

	/* Pointing at one kingdom fades the other two. */
	.k {
		transition: opacity 0.25s ease;
	}
	svg:has(.k:hover) .k:not(:hover) {
		opacity: 0.3;
	}

	.wave {
		animation: drift-left 6s linear infinite;
	}
	.wave.b {
		animation-name: drift-right;
		animation-duration: 9s;
	}
	@keyframes drift-left {
		to {
			transform: translateX(-9px);
		}
	}
	@keyframes drift-right {
		from {
			transform: translateX(-9px);
		}
		to {
			transform: translateX(0);
		}
	}

	.bob {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: bob 4s ease-in-out infinite;
	}
	.bob.slow {
		animation-duration: 5.5s;
		animation-delay: -1.5s;
	}
	.bob.fast {
		animation-duration: 3.2s;
		animation-delay: -0.8s;
	}
	@keyframes bob {
		0%,
		100% {
			transform: translateY(0) rotate(-0.8deg);
		}
		50% {
			transform: translateY(-2px) rotate(0.8deg);
		}
	}

	/* Swings from the hook at the top of its chain while the tower is hovered. */
	.bell {
		transform-box: fill-box;
		transform-origin: 50% 0;
	}
	.k:hover .bell {
		animation: ring 1.3s ease-in-out infinite;
	}
	@keyframes ring {
		0%,
		100% {
			transform: rotate(0deg);
		}
		25% {
			transform: rotate(16deg);
		}
		75% {
			transform: rotate(-16deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.wave,
		.bob,
		.k:hover .bell {
			animation: none;
		}
	}
</style>
