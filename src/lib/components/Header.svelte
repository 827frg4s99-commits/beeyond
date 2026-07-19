<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	const links = [
		{ href: '/', label: 'Start' },
		{ href: '/journey', label: 'Customer Journey' },
		{ href: '/marke', label: 'Marke' },
		{ href: '/claims', label: 'Green Claims' },
		{ href: '/future', label: 'Future 2030' }
	];

	let offen = $state(false);
	let gescrollt = $state(false);

	onMount(() => {
		const onScroll = () => (gescrollt = window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	const istAktiv = (href: string) => {
		const pfad = page.url.pathname.replace(base, '') || '/';
		return href === '/' ? pfad === '/' : pfad.startsWith(href);
	};
</script>

<header class="kopf" class:kopf--fest={gescrollt || offen}>
	<div class="kopf__zeile">
		<a class="marke" href="{base}/" aria-label="Beeyond Startseite">
			<img class="marke__biene" src="{base}/assets/biene.png" alt="" />
			<span class="marke__wort">beeyond</span>
		</a>

		<nav class="nav" class:nav--offen={offen} aria-label="Hauptnavigation">
			{#each links as l (l.href)}
				<a
					class="nav__link"
					class:nav__link--aktiv={istAktiv(l.href)}
					href="{base}{l.href}"
					onclick={() => (offen = false)}>{l.label}</a
				>
			{/each}
		</nav>

		<button
			class="burger"
			aria-expanded={offen}
			aria-label="Menü öffnen oder schließen"
			onclick={() => (offen = !offen)}
		>
			<span></span><span></span><span></span>
		</button>
	</div>
</header>

<style>
	.kopf {
		position: fixed;
		inset-inline: 0;
		top: 0;
		z-index: 50;
		transition: background 0.35s ease, box-shadow 0.35s ease;
	}
	.kopf--fest {
		background: rgba(11, 11, 11, 0.86);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		box-shadow: 0 1px 0 rgba(254, 255, 254, 0.08);
	}
	.kopf__zeile {
		max-width: var(--inhalt);
		margin-inline: auto;
		padding: 0.85rem var(--rand);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.marke {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		color: var(--papier);
	}
	.marke__biene {
		width: 2rem;
		height: auto;
		filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4));
	}
	.marke__wort {
		font-weight: 800;
		font-size: 1.25rem;
		letter-spacing: 0.04em;
		text-transform: lowercase;
	}
	.nav {
		display: flex;
		align-items: center;
		gap: clamp(0.9rem, 2vw, 1.8rem);
	}
	.nav__link {
		color: rgba(254, 255, 254, 0.78);
		text-decoration: none;
		font-size: 0.82rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		padding-block: 0.4rem;
		border-bottom: 2px solid transparent;
		transition: color 0.25s ease, border-color 0.25s ease;
	}
	.nav__link:hover {
		color: var(--papier);
	}
	.nav__link--aktiv {
		color: var(--gelb);
		border-color: var(--gelb);
	}
	.burger {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: 0;
		padding: 0.5rem;
		cursor: pointer;
	}
	.burger span {
		display: block;
		width: 24px;
		height: 2px;
		background: var(--papier);
	}

	@media (max-width: 820px) {
		.burger {
			display: flex;
		}
		.nav {
			position: fixed;
			top: 3.6rem;
			inset-inline: 0;
			flex-direction: column;
			align-items: flex-start;
			gap: 0;
			background: rgba(11, 11, 11, 0.96);
			backdrop-filter: blur(14px);
			padding: 0.5rem var(--rand) 1.25rem;
			transform: translateY(-120%);
			opacity: 0;
			pointer-events: none;
			transition: transform 0.3s ease, opacity 0.3s ease;
		}
		.nav--offen {
			transform: none;
			opacity: 1;
			pointer-events: auto;
		}
		.nav__link {
			width: 100%;
			padding-block: 0.8rem;
			border-bottom: 1px solid rgba(254, 255, 254, 0.08);
		}
		.nav__link--aktiv {
			border-color: var(--gelb);
		}
	}
</style>
