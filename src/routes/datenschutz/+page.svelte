<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
	<title>Datenschutz, Beeyond</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header class="kopfband dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb">Rechtliches</p>
		<h1 class="display">Datenschutz</h1>
	</div>
</header>

<section class="sektion">
	<div class="inhalt recht" use:reveal>
		<h2 class="h3">Keine Datenerhebung durch diese Website</h2>
		<p>
			Diese Website ist eine statische Präsentationsseite eines studentischen Projekts. Sie
			verwendet keine Cookies, keine Analyse-Tools, keine Tracker und keine Formulare. Es werden
			keine personenbezogenen Daten durch uns erhoben, gespeichert oder verarbeitet.
		</p>

		<h2 class="h3">Hosting</h2>
		<p>
			Die Seite wird über GitHub Pages (GitHub Inc.) ausgeliefert. Beim Aufruf verarbeitet GitHub
			technisch notwendige Verbindungsdaten wie die IP-Adresse in Server-Logs. Details dazu stehen
			in der Datenschutzerklärung von GitHub.
		</p>

		<h2 class="h3">Schriften und Medien</h2>
		<p>
			Alle Schriften, Bilder und Medien liegen lokal auf dem Server. Beim Besuch der Seite werden
			keine Verbindungen zu Drittanbietern wie Google Fonts aufgebaut.
		</p>
	</div>
</section>

<style>
	.kopfband {
		padding-block: 9rem 4rem;
	}
	.recht {
		max-width: 46rem;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}
	.recht .h3 {
		margin-top: 1.6rem;
	}
</style>
