<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
	<title>Impressum, Beeyond</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header class="kopfband dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb">Rechtliches</p>
		<h1 class="display">Impressum</h1>
	</div>
</header>

<section class="sektion">
	<div class="inhalt recht" use:reveal>
		<h2 class="h3">Studentisches Projekt</h2>
		<p>
			Diese Website ist ein nicht-kommerzielles Studienprojekt im Kurs Sustainable Brands: Circular
			Economy und Design an der Brand University of Applied Sciences, Hamburg. Die Marke Beeyond,
			alle Produkte, Angebote und Claims sind fiktiv und Teil einer Abschlusspräsentation. Es
			besteht kein echter Shop und kein echtes Angebot.
		</p>

		<h2 class="h3">Projektteam</h2>
		<p>Carlotta Richter, Luisa Waldmann, Roxane Ulrich, Salome Schönberger, Maximilian Zuschlag</p>

		<h2 class="h3">Kontakt</h2>
		<p>
			Für Rückfragen zum Projekt: über die Brand University of Applied Sciences, Hamburg.
		</p>

		<h2 class="h3">Bildnachweise</h2>
		<p>
			Alle Abbildungen, Illustrationen und Mockups stammen aus der projekteigenen
			Abschlusspräsentation des Teams.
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
