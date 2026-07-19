<script lang="ts">
	import { base } from '$app/paths';
	import { reveal } from '$lib/actions/reveal';

	const saeulen = [
		{
			titel: 'Produktsortiment',
			text: 'Fokus auf bienenfreundliche Pflanzen für urbane Räume.'
		},
		{
			titel: 'Zirkuläres Verpackungssystem',
			text: 'Mehrfach nutzen statt einmal entsorgen.'
		},
		{
			titel: 'Markenversprechen',
			text: 'Aus jeder Lieferung entsteht neuer Lebensraum.'
		},
		{
			titel: 'Urbane Spezialisierung',
			text: 'Einfache Begrünung für Balkon, Terrasse und kleine Flächen.'
		}
	];

	const merkmale = [
		{ titel: 'Wenig Platz', text: 'Balkon, Terrasse, Fensterbank.' },
		{ titel: 'Design-Anspruch', text: 'Soll schön sein, nicht nur funktional.' },
		{ titel: 'Wenig Fachwissen', text: 'Unsicher, welche Arten passen.' },
		{ titel: 'Wirkung ohne Aufwand', text: 'Beitrag leisten, ohne sich einzuarbeiten.' }
	];

	const wettbewerber = [
		{
			name: 'Native Plants',
			staerke: 'Große Auswahl und hohe Fachkompetenz im Online-Pflanzenversand.',
			schwaeche: 'Funktionale Positionierung und lineare Versandlogistik.'
		},
		{
			name: 'Plantura',
			staerke: 'Moderne, lifestyleorientierte Gartenmarke mit starker digitaler Kommunikation.',
			schwaeche: 'Kein zirkuläres Verpackungserlebnis.'
		},
		{
			name: 'Pflanzen-Kölle',
			staerke: 'Hohe Glaubwürdigkeit durch eigene Gärtnereien und Beratung.',
			schwaeche: 'Kein geschlossenes Rückgabe- und Mehrwegsystem.'
		}
	];
</script>

<svelte:head>
	<title>Die Marke, Beeyond</title>
	<meta
		name="description"
		content="Vision, Mission und Positionierung von Beeyond: bienenfreundliche Pflanzen im zirkulären Versand."
	/>
</svelte:head>

<header class="kopfband dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Die Marke</p>
		<h1 class="display" use:reveal>Bee. Beyond.<br />Beeyond.</h1>
		<p class="lead" use:reveal>
			&bdquo;Bee&ldquo; macht den Fokus auf Bienen, Bestäuber und Biodiversität sofort erkennbar.
			&bdquo;Beyond&ldquo; steht dafür, dass unsere Wirkung über den eigentlichen Pflanzenkauf
			hinausgeht. Beeyond steht für einen Pflanzenversand, dessen Wirkung über den Kauf hinausgeht,
			für Bienen und geschlossene Kreisläufe.
		</p>
	</div>
</header>

<section class="sektion">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Vision, Mission, Purpose</p>
		<div class="vmp">
			<div class="karte" use:reveal>
				<h2 class="h3">Vision</h2>
				<p class="muted">
					Eine Welt, in der aus Versand kein Abfall, sondern neuer Lebensraum entsteht, für
					Bienen, Insekten und eine vielfältigere Natur.
				</p>
			</div>
			<div class="karte" use:reveal>
				<h2 class="h3">Mission</h2>
				<p class="muted">
					Wir revolutionieren den Pflanzenversand mit einem zirkulären Logistiksystem, das
					bienenfreundliche Pflanzen sicher transportiert, Verpackungsabfall reduziert und unseren
					Versandboxen nach mehreren Nutzungszyklen ein zweites Leben als einpflanzbarer
					Wildblumen-Karton gibt.
				</p>
			</div>
			<div class="karte" use:reveal>
				<h2 class="h3">Purpose</h2>
				<p class="muted">
					Wir existieren, um nachhaltiges Handeln im Alltag einfach zu machen und der Natur mit
					jeder Lieferung ein Stück Lebensraum zurückzugeben.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="sektion dark usp">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Positionierung</p>
		<h2 class="h2" use:reveal>
			Bislang verbindet kein Anbieter einen konsequenten Bienenfokus mit einem ganzheitlichen
			zirkulären Kreislaufsystem.
		</h2>
		<p class="lead" use:reveal>
			Die Wettbewerbsanalyse zeigt eine klare Marktlücke. Genau dort steht Beeyond.
		</p>
		<div class="saeulen">
			{#each saeulen as s, i (s.titel)}
				<div class="saeule" use:reveal style="transition-delay: {i * 80}ms">
					<span class="chip">{i + 1}</span>
					<h3 class="h3">{s.titel}</h3>
					<p>{s.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="sektion">
	<div class="inhalt wett">
		<div>
			<p class="eyebrow" use:reveal>Engste Wettbewerber</p>
			<h2 class="h2" use:reveal>Stark im Sortiment,<br />linear in der Logistik.</h2>
			<div class="wett__liste">
				{#each wettbewerber as w (w.name)}
					<div class="karte wett__karte" use:reveal>
						<h3 class="h3">{w.name}</h3>
						<p class="muted">{w.staerke}</p>
						<p class="wett__schwaeche">Schwäche: {w.schwaeche}</p>
					</div>
				{/each}
			</div>
		</div>
		<figure class="wett__bild" use:reveal>
			<img src="{base}/assets/purposecard.jpg" alt="Beeyond Purpose Card, ein Anhänger mit Blumenzeichnungen und dem Aufdruck Help a bee out" />
			<figcaption class="muted">Die Purpose Card liegt jeder Lieferung bei.</figcaption>
		</figure>
	</div>
</section>

<section class="sektion zielgruppe">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Zielgruppe</p>
		<h2 class="h2" use:reveal>Natur im Alltag,<br />auch ohne eigenen Garten.</h2>
		<p class="lead" use:reveal>
			Urban, 30 bis 50, Balkon statt Garten. Pilotstadt ist Hamburg.
		</p>
		<div class="merkmale">
			{#each merkmale as m, i (m.titel)}
				<div class="karte" use:reveal style="transition-delay: {i * 70}ms">
					<h3 class="h3">{m.titel}</h3>
					<p class="muted">{m.text}</p>
				</div>
			{/each}
		</div>
		<blockquote class="zitat" use:reveal>
			&bdquo;Ich möchte Pflanzen kaufen, die Bienen helfen, und eine Verpackung, die danach nicht
			einfach zu Abfall wird.&ldquo;
		</blockquote>
		<a class="btn" href="{base}/journey" use:reveal>So erlebt Mia die Marke</a>
	</div>
</section>

<style>
	.kopfband {
		padding-block: 10rem 5rem;
		background:
			radial-gradient(110% 80% at 75% 20%, #221f0d 0%, transparent 60%),
			var(--schwarz);
	}
	.kopfband .lead {
		margin-top: 1.5rem;
	}

	.vmp {
		margin-top: 2rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.4rem;
	}
	.vmp .h3 {
		margin-bottom: 0.6rem;
		text-transform: uppercase;
	}

	.usp .h2 {
		max-width: 56rem;
	}
	.usp .lead {
		margin-top: 1.2rem;
	}
	.saeulen {
		margin-top: 3rem;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.4rem;
	}
	.saeule {
		border-top: 3px solid var(--gelb);
		padding-top: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		align-items: flex-start;
	}
	.saeule p {
		color: rgba(254, 255, 254, 0.7);
		font-size: 0.92rem;
	}

	.wett {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
	}
	.wett__liste {
		margin-top: 2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.wett__karte .muted {
		margin-top: 0.4rem;
	}
	.wett__schwaeche {
		margin-top: 0.5rem;
		font-size: 0.88rem;
		font-weight: 600;
		color: #a8651f;
	}
	.wett__bild img {
		border-radius: var(--radius);
		box-shadow: var(--schatten);
	}
	.wett__bild figcaption {
		margin-top: 0.8rem;
		font-size: 0.85rem;
	}

	.zielgruppe {
		background: var(--creme-tief);
	}
	.merkmale {
		margin-top: 2.4rem;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.2rem;
	}
	.merkmale .h3 {
		margin-bottom: 0.4rem;
	}
	.zitat {
		margin-block: 2.6rem 2rem;
		font-size: clamp(1.3rem, 2.6vw, 1.9rem);
		font-weight: 700;
		line-height: 1.4;
		max-width: 46rem;
		border-left: 4px solid var(--gelb);
		padding-left: 1.4rem;
	}

	@media (max-width: 980px) {
		.vmp,
		.saeulen {
			grid-template-columns: 1fr;
		}
		.merkmale {
			grid-template-columns: 1fr 1fr;
		}
		.wett {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 560px) {
		.merkmale {
			grid-template-columns: 1fr;
		}
	}
</style>
