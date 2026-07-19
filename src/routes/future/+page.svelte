<script lang="ts">
	import { base } from '$app/paths';
	import { reveal } from '$lib/actions/reveal';

	const nordstern = [
		{
			titel: 'Führende Circular-Plant-Marke',
			text: 'Beeyond ist im DACH-Raum die erste Adresse für bienenfreundliche Pflanzen im zirkulären Versand. Die Marktlücke aus der Wettbewerbsanalyse ist besetzt.'
		},
		{
			titel: 'Kreislauf als Normalfall',
			text: 'Rückgabe oder Einpflanzen ist für Kundinnen und Kunden Routine geworden. Der zirkuläre Akt belohnt sich selbst, statt Aufwand zu erzeugen.'
		},
		{
			titel: 'Messbarer Impact',
			text: 'Jede Lieferung zahlt sichtbar auf neue Blühfläche ein, dokumentiert auf einer öffentlichen Impact-Karte mit Sorten- und Flächenbezug.'
		},
		{
			titel: 'Vom Produkt zur Plattform',
			text: 'Die Beeyond-Logik ist als B2B-System lizenzierbar: Unternehmen versenden im Beeyond-Kreislauf, statt eigene Einwegwege zu gehen.'
		}
	];

	const zahlen = [
		{
			wert: '500.000',
			titel: 'Boxen im Kreislauf',
			text: 'Versandboxen im Mehrwegsystem, jede ersetzt über ihre Lebensdauer mehrere Einwegverpackungen.'
		},
		{
			wert: '1 Mio. m²',
			titel: 'Neue Blühfläche',
			text: 'Durch eingepflanzte Kartons und verkaufte Pflanzen entstandener Lebensraum.'
		},
		{
			wert: '≥ 80 %',
			titel: 'Rücklauf- oder Einpflanzquote',
			text: 'Anteil der Boxen, die im System bleiben. Die Kennzahl, mit der unser Modell steht und fällt.'
		},
		{
			wert: '25+',
			titel: 'B2B-Partner im System',
			text: 'Unternehmen, die die Beeyond-Logik lizenziert haben und zirkulär verschicken.'
		}
	];

	const roadmap = [
		{
			jahr: '2026',
			titel: 'Launch und Beweis',
			text: 'D2C-Start in Hamburg. Keimfähigkeit, Kompostierbarkeit und 7 bis 8 Transportzyklen werden zertifiziert, jeder Claim bekommt seinen Beleg.'
		},
		{
			jahr: '2027',
			titel: 'Skalierung',
			text: 'Deutschlandweiter Versand. Rückgabenetz über Partner-Floristen und Abholung beim nächsten Kauf, Rückgabe ohne Zusatzaufwand.'
		},
		{
			jahr: '2028',
			titel: 'B2B-Pilot',
			text: '»Beeyond Circle« startet mit drei Pilotpartnern im Pflanzen- und Blumenversand: gleiche Box, gleicher Kreislauf, geteilte Logistik.'
		},
		{
			jahr: '2029',
			titel: 'Plattform',
			text: 'Lizenzmodell und Impact-Reporting für Partner gehen live. Rücklauflogistik und Rückgabepunkte werden im Netzwerk geteilt.'
		},
		{
			jahr: '2030',
			titel: 'Standard',
			text: 'Die Beeyond-Logik ist Referenz für zirkulären Versand mit Biodiversitäts-Mehrwert, im Einklang mit den EU-Zielen für 2030.'
		}
	];

	const circle = [
		{
			titel: 'Box-as-a-Service',
			text: 'Mehrweg-Pflanzbox inklusive Rücklauflogistik und Aufbereitung, bezahlt pro Nutzungszyklus statt pro gekauftem Karton.'
		},
		{
			titel: 'Impact-Reporting',
			text: 'PPWR- und CSRD-fähige Daten je Sendung: Zyklen, Rücklaufquote, entstandene Blühfläche.'
		},
		{
			titel: 'Co-Branding »Powered by Beeyond«',
			text: 'Partner kommunizieren mit unseren belegten Green Claims und vermeiden eigene Greenwashing-Risiken.'
		}
	];

	const leitplanken = [
		{
			titel: 'Kein Claim ohne Beleg',
			text: 'Jede Umweltaussage bleibt spezifisch, nachprüfbar und EmpCo-konform. Im eigenen Shop genauso wie bei jedem B2B-Partner.'
		},
		{
			titel: 'Wachstum nur im Kreislauf',
			text: 'Keine Einweg-Produktlinie, auch nicht im B2B. Was den Kreislauf verlässt, wird eingepflanzt oder recycelt.'
		},
		{
			titel: 'Heimisch und regional',
			text: 'Saatgut bleibt geprüft und regional. Saatgutrecht und Artenschutz-Verordnung setzen den Rahmen für jedes neue Produkt.'
		},
		{
			titel: 'Partner-Mindeststandard',
			text: 'Die Lizenz gibt es nur, solange Partner die vereinbarte Rücklaufquote halten.'
		},
		{
			titel: 'Radikale Transparenz',
			text: 'Ein öffentlicher Impact-Bericht pro Jahr. Auch dann, wenn wir Ziele verfehlen, denn Vertrauen entsteht am belegten Ergebnis.'
		}
	];
</script>

<svelte:head>
	<title>Future Scenario 2030, Beeyond</title>
	<meta
		name="description"
		content="Wo Beeyond 2030 steht: 500.000 Boxen im Kreislauf, 1 Mio. m² neue Blühfläche und Beeyond Circle als B2B-System."
	/>
</svelte:head>

<header class="kopfband dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Future Scenario 2030</p>
		<h1 class="display" use:reveal>2030 ist Beeyond<br />mehr als eine Marke.</h1>
		<p class="lead" use:reveal>
			Aus einer Verpackung, die Wurzeln schlägt, ist ein Standard geworden, den andere übernehmen:
			Jede Lieferung, ob an Kundinnen und Kunden oder über Partner, gibt der Natur ein Stück
			Lebensraum zurück.
		</p>
	</div>
</header>

<section class="sektion">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>North Star</p>
		<h2 class="h2" use:reveal>Vier Zielbilder machen die Vision konkret,<br />vom Produkt zur Plattform.</h2>
		<div class="nord">
			{#each nordstern as n, i (n.titel)}
				<div class="karte" use:reveal style="transition-delay: {i * 70}ms">
					<span class="chip">{i + 1}</span>
					<h3 class="h3">{n.titel}</h3>
					<p class="muted">{n.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="sektion dark">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Das Zielbild in Zahlen</p>
		<div class="zahlen">
			{#each zahlen as z (z.wert)}
				<div class="zahl" use:reveal>
					<span class="zahl__wert">{z.wert}</span>
					<h3 class="h3">{z.titel}</h3>
					<p>{z.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="sektion">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Roadmap</p>
		<h2 class="h2" use:reveal>Der Weg dorthin: 2026 bis 2030</h2>
		<ol class="weg">
			{#each roadmap as r (r.jahr)}
				<li class="weg__schritt" use:reveal>
					<span class="weg__jahr">{r.jahr}</span>
					<div>
						<h3 class="h3">{r.titel}</h3>
						<p class="muted">{r.text}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="sektion dark circle">
	<div class="inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Beeyond Circle</p>
		<h2 class="h2" use:reveal>Ab 2028 öffnen wir<br />unseren Kreislauf für Unternehmen.</h2>
		<p class="lead" use:reveal>
			Verpackung, Rücklauf und belegter Impact als Service: Versender übernehmen die Beeyond-Logik,
			ohne sie selbst aufbauen zu müssen. Jede Partner-Sendung vergrößert den Kreislauf, statt
			neuen Abfall zu erzeugen. Erste Zielbranchen: Pflanzen- und Blumenversand, Bio-Lebensmittel,
			Naturkosmetik.
		</p>
		<div class="circle__raster">
			{#each circle as c (c.titel)}
				<div class="circle__karte" use:reveal>
					<h3 class="h3">{c.titel}</h3>
					<p>{c.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="sektion leit">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Leitplanken</p>
		<h2 class="h2" use:reveal>Woran wir uns 2030 messen lassen</h2>
		<div class="leit__liste">
			{#each leitplanken as l, i (l.titel)}
				<div class="leit__punkt" use:reveal>
					<span class="chip">{i + 1}</span>
					<div>
						<h3 class="h3">{l.titel}</h3>
						<p class="muted">{l.text}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="schluss dark">
	<img class="schluss__bild" src="{base}/assets/billboard-land.jpg" alt="" />
	<div class="schluss__schleier"></div>
	<div class="inhalt schluss__inhalt">
		<p class="display schluss__satz" use:reveal>
			Weil auch Verpackung Wurzeln schlagen kann.<br />
			<span>Bei uns und bei denen, die unsere Strategie übernehmen.</span>
		</p>
	</div>
</section>

<style>
	.kopfband {
		padding-block: 10rem 5rem;
		background:
			radial-gradient(110% 80% at 70% 25%, #221f0d 0%, transparent 60%),
			var(--schwarz);
	}
	.kopfband .lead {
		margin-top: 1.5rem;
	}

	.nord {
		margin-top: 2.4rem;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.3rem;
	}
	.nord .karte {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		align-items: flex-start;
	}

	.zahlen {
		margin-top: 2.2rem;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 2.2rem;
	}
	.zahl {
		border-top: 3px solid var(--gelb);
		padding-top: 1.2rem;
	}
	.zahl__wert {
		font-size: clamp(2.6rem, 5vw, 4rem);
		font-weight: 800;
		color: var(--gelb);
		line-height: 1;
		display: block;
		margin-bottom: 0.5rem;
	}
	.zahl p {
		margin-top: 0.4rem;
		color: rgba(254, 255, 254, 0.7);
		font-size: 0.95rem;
		max-width: 28rem;
	}

	.weg {
		margin-top: 2.6rem;
		list-style: none;
		display: flex;
		flex-direction: column;
	}
	.weg__schritt {
		display: grid;
		grid-template-columns: 7rem 1fr;
		gap: 1.4rem;
		padding-block: 1.4rem;
		border-top: 1px solid var(--linie);
	}
	.weg__schritt:last-child {
		border-bottom: 1px solid var(--linie);
	}
	.weg__jahr {
		font-weight: 800;
		font-size: 1.5rem;
		color: var(--schwarz);
		background: var(--gelb);
		border-radius: 0.6rem;
		height: fit-content;
		padding: 0.3rem 0;
		text-align: center;
	}
	.weg__schritt .muted {
		margin-top: 0.3rem;
		max-width: 44rem;
	}

	.circle__raster {
		margin-top: 2.6rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.4rem;
	}
	.circle__karte {
		border: 1px solid rgba(254, 215, 23, 0.35);
		border-radius: var(--radius);
		padding: 1.4rem;
		background: rgba(254, 215, 23, 0.06);
	}
	.circle__karte p {
		margin-top: 0.5rem;
		color: rgba(254, 255, 254, 0.72);
		font-size: 0.92rem;
	}

	.leit {
		background: var(--creme-tief);
	}
	.leit__liste {
		margin-top: 2.4rem;
		display: flex;
		flex-direction: column;
		gap: 1.4rem;
		max-width: 52rem;
	}
	.leit__punkt {
		display: flex;
		gap: 1rem;
		align-items: flex-start;
	}
	.leit__punkt .muted {
		margin-top: 0.25rem;
	}

	.schluss {
		position: relative;
		min-height: 70vh;
		display: flex;
		align-items: center;
		overflow: hidden;
	}
	.schluss__bild {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.schluss__schleier {
		position: absolute;
		inset: 0;
		background: linear-gradient(rgba(11, 11, 11, 0.75), rgba(11, 11, 11, 0.55));
	}
	.schluss__inhalt {
		position: relative;
		z-index: 1;
		padding-block: 6rem;
	}
	.schluss__satz {
		font-size: clamp(1.8rem, 4.4vw, 3.6rem);
	}
	.schluss__satz span {
		display: block;
		margin-top: 1rem;
		font-size: clamp(1rem, 2vw, 1.4rem);
		font-weight: 600;
		text-transform: none;
		letter-spacing: 0;
		color: rgba(254, 255, 254, 0.85);
	}

	@media (max-width: 980px) {
		.nord,
		.zahlen,
		.circle__raster {
			grid-template-columns: 1fr;
		}
		.weg__schritt {
			grid-template-columns: 4.6rem 1fr;
			gap: 1rem;
		}
		.weg__jahr {
			font-size: 1.1rem;
		}
	}
</style>
