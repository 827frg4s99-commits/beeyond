<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		/** Scroll-Länge der Szene in Viewport-Höhen (z.B. 4 = 400vh) */
		length?: number;
		label?: string;
		children: Snippet<[number]>;
	}
	let { length = 4, label = '', children }: Props = $props();

	let p = $state(0);
	let outer: HTMLElement;
	let reduced = $state(false);

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			p = 1;
			return;
		}

		let target = 0;
		let current = 0;
		let raf = 0;

		const measure = () => {
			const r = outer.getBoundingClientRect();
			const total = r.height - window.innerHeight;
			target = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
			if (!raf) raf = requestAnimationFrame(tick);
		};

		const tick = () => {
			raf = 0;
			current += (target - current) * 0.16;
			if (Math.abs(target - current) < 0.0008) current = target;
			p = current;
			if (current !== target) raf = requestAnimationFrame(tick);
		};

		// Debug-Haken: erlaubt es, den Fortschritt aller Szenen von außen zu setzen
		// (window.dispatchEvent(new CustomEvent('scrub-debug', { detail: 0.5 })))
		const debug = (e: Event) => {
			const wert = (e as CustomEvent).detail;
			if (typeof wert === 'number') {
				target = Math.min(1, Math.max(0, wert));
				current = target;
				p = target;
			}
		};

		window.addEventListener('scroll', measure, { passive: true });
		window.addEventListener('resize', measure);
		window.addEventListener('scrub-debug', debug);
		measure();

		return () => {
			window.removeEventListener('scroll', measure);
			window.removeEventListener('resize', measure);
			window.removeEventListener('scrub-debug', debug);
			if (raf) cancelAnimationFrame(raf);
		};
	});
</script>

<section
	bind:this={outer}
	class="scrub"
	class:scrub--reduced={reduced}
	style="--scrub-length: {reduced ? 100 : length * 100}vh"
	aria-label={label || undefined}
>
	<div class="scrub__pin">
		{@render children(p)}
	</div>
</section>

<style>
	.scrub {
		position: relative;
		height: var(--scrub-length);
	}
	.scrub__pin {
		position: sticky;
		top: 0;
		height: 100vh;
		height: 100dvh;
		overflow: hidden;
	}
</style>
