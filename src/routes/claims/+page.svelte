<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const empco = [
		{
			titel: 'Klarheit statt Kleingedrucktes',
			text: 'Umweltbegriffe müssen in der Aussage selbst erklärt werden, nicht erst in der Fußnote.'
		},
		{
			titel: 'Vergleiche nur mit Grundlage',
			text: 'Vergleichende Aussagen brauchen eine nachvollziehbare, belastbare Grundlage.'
		},
		{
			titel: 'Keine selbst erfundenen Siegel',
			text: 'Eigene Nachhaltigkeitssiegel ohne unabhängige Zertifizierung sind untersagt.'
		},
		{
			titel: 'Fahrpläne statt vager Versprechen',
			text: 'Zukunftsbezogene Versprechen brauchen konkrete, überprüfbare Fahrpläne.'
		}
	];

	const claims = [
		{
			risiko: 'Vage Sammelbegriffe',
			claim: 'Verpackung mit ökologischem Mehrwert',
			beleg: 'Sachlich benannt statt pauschal: konkret Mehrfachnutzung, Materialkreislauf und Biodiversitätsförderung statt „nachhaltig“.'
		},
		{
			risiko: 'Unbelegte Mehrfachnutzung',
			claim: 'Mehrfach nutzbar: ca. 7 bis 8 Transportzyklen',
			beleg: 'Die Zyklenzahl aus dem Material-Reality-Check wird direkt in der Aussage genannt.'
		},
		{
			risiko: 'Kompostierbarkeit ohne Nachweis',
			claim: 'Zertifiziert kompostierbares Material',
			beleg: 'Die Zertifizierung nach benannter Richtlinie steht direkt in der Aussage, nicht im Kleingedruckten.'
		},
		{
			risiko: 'Ungewisse Keimfähigkeit',
			claim: 'Enthält regionale Wildblumensamen',
			beleg: 'Angabe der geprüften Keimfähigkeitsrate statt einer pauschalen Erfolgsgarantie.'
		},
		{
			risiko: 'Unbewiesenes Rückgabesystem',
			claim: 'Rückgabefähig oder direkt einpflanzbar, du hast die Wahl',
			beleg: 'Konkrete Rückgabepunkte werden kommuniziert. Der zweite Pfad macht die Aussage auch ohne Infrastruktur in der Nähe wahr.'
		},
		{
			risiko: 'Pauschale Bienenfreundlichkeit',
			claim: 'Nahrungsquelle für heimische Bestäuberarten',
			beleg: 'Sortenliste mit Blühzeiten und Artenbezug, z. B. Esparsette als Nahrungspflanze für mindestens 25 Wildbienenarten.'
		}
	];

	const weitere = [
		{
			claim: 'Wachstum nach mehrfacher Nutzung',
			text: 'Der Karton wird nach seinen Transportzyklen eingepflanzt, der Kreislauf endet im Wachsen, nicht im Müll.'
		},
		{
			claim: 'Vom Transportmittel zum Wachstumsort',
			text: 'Beschreibt die doppelte Funktion des Kartons konkret.'
		},
		{
			claim: 'Du hast die Wahl: rückgabefähig oder einpflanzbar',
			text: 'Zwei ehrliche Pfade statt einer Rückgabepflicht. Die Aussage bleibt auch ohne dichtes Rückgabenetz wahr.'
		},
		{
			claim: 'Ersetzt mehrere Einwegverpackungen',
			text: 'Einsetzbar, sobald die Zyklenzahl von ca. 7 bis 8 als belastbare Grundlage benannt wird.'
		}
	];
</script>

<svelte:head>
	<title>Green Claims mit Belegen, Beeyond</title>
	<meta
		name="description"
		content="Kein Claim ohne Beleg: Wie Beeyond die sechs größten Greenwashing-Risiken mit sachlichen, nachprüfbaren Green Claims beantwortet."
	/>
</svelte:head>

<header class="kopfband dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Glaubwürdigkeit</p>
		<h1 class="display" use:reveal>Kein Claim<br />ohne Beleg.</h1>
		<p class="lead" use:reveal>
			Glaubwürdigkeit entsteht durch belegbare Aussagen, nicht durch Versprechen. Für sechs
			identifizierte Greenwashing-Risiken wurden sachliche, spezifische und nachprüfbare Claims
			entwickelt, die den Anforderungen der EmpCo-Richtlinie ab dem 27.09.2026 entsprechen.
		</p>
	</div>
</header>

<section class="sektion">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Ein Versprechen, zwei Ebenen</p>
		<h2 class="h2" use:reveal>Der Marken-Claim trägt die Emotion,<br />der Green Claim den Beleg.</h2>
		<div class="ebenen">
			<div class="karte ebene" use:reveal>
				<span class="ebene__label">Claim</span>
				<p class="ebene__satz">&bdquo;Weil auch Verpackung Wurzeln schlagen kann.&ldquo;</p>
				<p class="muted">
					Bringt die Idee emotional auf den Punkt und enthält das Markenversprechen in einem Satz.
				</p>
			</div>
			<div class="karte ebene ebene--gruen" use:reveal>
				<span class="ebene__label">Green Claim</span>
				<p class="ebene__satz">&bdquo;Verpackung mit ökologischem Mehrwert&ldquo;</p>
				<p class="muted">
					Beschreibt sachlich, dass die Verpackung nicht nur schützt und transportiert, sondern
					zusätzlich bienenfreundliche Pflanzen fördert.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="sektion dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Rechtlicher Rahmen</p>
		<h2 class="h2" use:reveal>Die EmpCo-Richtlinie</h2>
		<p class="lead" use:reveal>
			EU-Richtlinie 2024/825, &bdquo;Empowering Consumers for the Green Transition&ldquo;,
			verbindlich ab dem 27.09.2026. Beeyond übertrifft diese Standards von Anfang an.
		</p>
		<div class="empco">
			{#each empco as e, i (e.titel)}
				<div class="empco__punkt" use:reveal style="transition-delay: {i * 70}ms">
					<span class="chip">{i + 1}</span>
					<div>
						<h3 class="h3">{e.titel}</h3>
						<p>{e.text}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="sektion">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Sechs Risiken, sechs Antworten</p>
		<h2 class="h2" use:reveal>Passende Claims,<br />überzeugend und belegt.</h2>
		<div class="claims">
			{#each claims as c, i (c.risiko)}
				<article class="karte claim" use:reveal>
					<div class="claim__risiko">
						<span class="chip">{i + 1}</span>
						<span>{c.risiko}</span>
					</div>
					<p class="claim__satz">&bdquo;{c.claim}&ldquo;</p>
					<p class="claim__beleg muted">{c.beleg}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="sektion weitere">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Erweiterung</p>
		<h2 class="h2" use:reveal>Vier weitere Claims,<br />einsatzbereit mit Beleg.</h2>
		<div class="weitere__raster">
			{#each weitere as w (w.claim)}
				<div class="karte" use:reveal>
					<p class="claim__satz">&bdquo;{w.claim}&ldquo;</p>
					<p class="muted">{w.text}</p>
				</div>
			{/each}
		</div>
		<p class="weitere__hinweis" use:reveal>
			Jeder dieser Claims geht erst live, wenn der Beleg steht.
		</p>
	</div>
</section>

<section class="sektion dark fazit">
	<div class="inhalt fazit__raster">
		<div use:reveal>
			<span class="stat__wert">6</span>
			<span class="fazit__text">identifizierte Risiken, sauber benannt statt wegdiskutiert</span>
		</div>
		<div use:reveal>
			<span class="stat__wert">6</span>
			<span class="fazit__text">Claims mit Beleg, konkret und nachprüfbar</span>
		</div>
		<div use:reveal>
			<span class="stat__wert">2026</span>
			<span class="fazit__text">EmpCo-Standard, den wir schon heute übertreffen</span>
		</div>
	</div>
	<p class="inhalt fazit__satz" use:reveal>
		Je konkreter das Versprechen, desto größer die Beweislast und desto stärker das Vertrauen.
	</p>
</section>

<style>
	.kopfband {
		padding-block: 10rem 5rem;
		background:
			radial-gradient(110% 80% at 25% 25%, #221f0d 0%, transparent 60%),
			var(--schwarz);
	}
	.kopfband .lead {
		margin-top: 1.5rem;
	}

	.ebenen {
		margin-top: 2.4rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.4rem;
	}
	.ebene__label {
		display: inline-block;
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		background: var(--schwarz);
		color: var(--papier);
		border-radius: 999px;
		padding: 0.3rem 0.85rem;
	}
	.ebene--gruen .ebene__label {
		background: var(--gelb);
		color: var(--schwarz);
	}
	.ebene__satz {
		margin-block: 1rem 0.6rem;
		font-size: clamp(1.2rem, 2.2vw, 1.55rem);
		font-weight: 700;
		line-height: 1.35;
	}

	.empco {
		margin-top: 2.6rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.6rem;
	}
	.empco__punkt {
		display: flex;
		gap: 1rem;
		align-items: flex-start;
	}
	.empco__punkt p {
		margin-top: 0.35rem;
		color: rgba(254, 255, 254, 0.7);
		font-size: 0.95rem;
	}

	.claims {
		margin-top: 2.6rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.2rem;
	}
	.claim__risiko {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--grau);
	}
	.claim__satz {
		margin-block: 0.9rem 0.5rem;
		font-weight: 700;
		font-size: 1.05rem;
		line-height: 1.4;
	}
	.claim__beleg {
		font-size: 0.88rem;
	}

	.weitere {
		background: var(--creme-tief);
	}
	.weitere__raster {
		margin-top: 2.4rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.2rem;
	}
	.weitere__hinweis {
		margin-top: 2rem;
		font-weight: 700;
		background: var(--gelb);
		display: inline-block;
		padding: 0.7rem 1.2rem;
		border-radius: 0.6rem;
		margin-left: var(--rand);
	}
	.weitere .weitere__hinweis {
		margin-left: 0;
	}

	.fazit__raster {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	.fazit .stat__wert {
		font-size: clamp(2.6rem, 5vw, 4rem);
		font-weight: 800;
		color: var(--gelb);
		display: block;
		line-height: 1;
	}
	.fazit__text {
		display: block;
		margin-top: 0.5rem;
		font-size: 0.92rem;
		color: rgba(254, 255, 254, 0.7);
		max-width: 16rem;
	}
	.fazit__satz {
		margin-top: 3rem;
		font-size: clamp(1.1rem, 2vw, 1.4rem);
		font-weight: 700;
		border-left: 4px solid var(--gelb);
		padding-left: 1.2rem;
	}

	@media (max-width: 980px) {
		.ebenen,
		.empco,
		.weitere__raster,
		.fazit__raster {
			grid-template-columns: 1fr;
		}
		.claims {
			grid-template-columns: 1fr;
		}
	}
</style>
