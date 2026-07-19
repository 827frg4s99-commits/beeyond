<script lang="ts">
	import { base } from '$app/paths';
	import ScrubScene from '$lib/scrub/ScrubScene.svelte';
	import Karton3D from '$lib/components/Karton3D.svelte';
	import { fadeWindow, seg, segSmooth, lerp } from '$lib/scrub/scrub';
	import { reveal } from '$lib/actions/reveal';

	const stats = [
		{ wert: '~18 Mio. t', text: 'Verpackungsabfall in Deutschland, jedes Jahr' },
		{ wert: '< 1 %', text: 'der Versandverpackungen sind derzeit Mehrweg' },
		{ wert: '−75 %', text: 'Fluginsekten-Biomasse in Schutzgebieten in 27 Jahren' },
		{ wert: '~63 %', text: 'der über 560 heimischen Wildbienenarten gelten nicht als ungefährdet' }
	];

	const schritte = [
		{
			nr: '01',
			titel: 'Kaufen',
			text: 'Du bestellst bienenfreundliche Pflanzen für Balkon, Terrasse und kleine Flächen, geliefert in der Beeyond Mehrwegbox.'
		},
		{
			nr: '02',
			titel: 'Zurückgeben',
			text: 'Beim nächsten Pflanzenkauf gibst du die Box einfach zurück. Pfand sichert den Rücklauf, ein Bonus belohnt ihn.'
		},
		{
			nr: '03',
			titel: 'Wiederverwenden',
			text: 'Jede Box übersteht ca. 7 bis 8 Transportzyklen und ersetzt so mehrere Einwegverpackungen.'
		},
		{
			nr: '04',
			titel: 'Einpflanzen',
			text: 'Nach der letzten Fahrt pflanzt du den Karton ein. Die schmalen Rillen der F-Welle tragen regionale Wildblumensamen.'
		},
		{
			nr: '05',
			titel: 'Weiterwachsen',
			text: 'Aus Versand wird Lebensraum: Nahrungsquelle für heimische Bestäuberarten, direkt vor deiner Tür.'
		}
	];

	const blumen = [
		{
			id: 'ysop',
			name: 'Blauer Ysop',
			fakt: 'Lange Blühdauer von Juli bis September, robust und pflegeleicht im Kübel.'
		},
		{
			id: 'sonnenhut',
			name: 'Sonnenhut',
			fakt: 'Ungefüllte Blüten geben Pollen und Nektar frei, Blüte bis in den Oktober.'
		},
		{
			id: 'esparsette',
			name: 'Esparsette',
			fakt: 'Nahrungspflanze für mindestens 25 Wildbienenarten.'
		},
		{
			id: 'klee',
			name: 'Klee',
			fakt: 'Früh- und spätblühend kombiniert, hält die Nahrung im Herbst verfügbar.'
		},
		{
			id: 'fenchel',
			name: 'Fenchel',
			fakt: 'Standortgerecht und ausgelegt auf kleine Gefäße, blüht im Hochsommer.'
		}
	];

	const ziele = [
		{ wert: '500.000', text: 'Boxen im Kreislauf' },
		{ wert: '1 Mio. m²', text: 'neue Blühfläche' },
		{ wert: '≥ 80 %', text: 'Rücklauf- oder Einpflanzquote' },
		{ wert: '25+', text: 'B2B-Partner im System' }
	];

	const schrittIndex = (p: number) => Math.min(4, Math.floor(p * 5));
</script>

<svelte:head>
	<title>Beeyond, die Verpackung, die weiterwächst</title>
	<meta
		name="description"
		content="Bienenfreundliche Pflanzen im zirkulären Versand: Die Beeyond Mehrwegbox fährt 7 bis 8 Zyklen und wird danach als Wildblumen-Karton eingepflanzt."
	/>
</svelte:head>

<!-- ========== Hero ========== -->
<section class="hero dark">
	<img class="hero__blume hero__blume--links" src="{base}/assets/blumen/esparsette-gelb.png" alt="" />
	<img class="hero__blume hero__blume--rechts" src="{base}/assets/blumen/fenchel-gelb.png" alt="" />

	<svg class="hero__flug" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<path
			d="M -60 340 C 160 150, 320 430, 520 310 C 650 235, 620 120, 735 140 C 850 160, 815 305, 705 295 C 640 288, 655 205, 785 192 C 960 175, 1060 265, 1280 200"
			fill="none"
			stroke="rgba(254, 215, 23, 0.5)"
			stroke-width="2.5"
			stroke-dasharray="1 13"
			stroke-linecap="round"
		/>
	</svg>
	<img class="hero__biene" src="{base}/assets/biene.png" alt="" aria-hidden="true" />

	<div class="inhalt hero__inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Bienenfreundliche Pflanzen im Kreislaufversand</p>
		<h1 class="display" use:reveal>
			Die Verpackung,<br />die <span class="gelb">weiterwächst.</span>
		</h1>
		<p class="lead hero__lead" use:reveal>
			Wir verkaufen bienenfreundliche Pflanzen in einer Verpackung, die am Ende selbst zur Pflanze
			wird. Ein Karton, mehrere Runden, ein geplantes Ende.
		</p>
		<div class="hero__aktionen" use:reveal>
			<a class="btn" href="{base}/journey">Die Journey mit Mia erleben</a>
			<a class="btn btn--ghost" href="{base}/marke">Marke entdecken</a>
		</div>
	</div>

	<div class="hero__hinweis" aria-hidden="true">
		<span></span>
		Scrollen
	</div>
</section>

<!-- ========== Statistik-Leiste ========== -->
<section class="stats" aria-label="Problem in Zahlen">
	<div class="inhalt stats__raster">
		{#each stats as s (s.wert)}
			<div class="stat" use:reveal>
				<span class="stat__wert">{s.wert}</span>
				<span class="stat__text">{s.text}</span>
			</div>
		{/each}
	</div>
	<p class="inhalt stats__quelle">
		Quellen: UBA / Destatis, Krefelder Studie (Hallmann et al. 2017), WWF
	</p>
</section>

<!-- ========== Markenidee ========== -->
<section class="sektion idee">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Die Markenidee</p>
		<h2 class="h2" use:reveal>Eine Pflanze. Mehrere Transporte.<br />Ein neues Leben.</h2>
		<p class="lead" use:reveal>
			Menschen wollen der Natur helfen, aber ihr gutes Gewissen bricht meist genau an der
			Verpackung. Beeyond dreht das um: Statt mehr Recycling herauszuholen, gestalten wir das Ende
			von Anfang an mit.
		</p>

		<div class="idee__karten">
			<div class="karte" use:reveal>
				<span class="chip">1</span>
				<h3 class="h3">Der zirkuläre Akt muss sich selbst belohnen</h3>
				<p class="muted">
					Kein zusätzlicher Aufwand wie Rückgabezwang oder Logistik. Der Kreislauf belohnt sich
					durch sichtbares Wachstum statt Rückgabepflicht.
				</p>
			</div>
			<div class="karte" use:reveal>
				<span class="chip">2</span>
				<h3 class="h3">Nachhaltigkeit muss am Objekt erlebbar sein</h3>
				<p class="muted">
					Vertrauen entsteht am konkreten Karton, nicht am Versprechen. Pauschale
					Nachhaltigkeitsclaims verstärken Misstrauen, erklärbare Objekte bauen es ab.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- ========== Kreislauf-Szene (Scroll-Scrub) ========== -->
<div class="dark">
	<ScrubScene length={6} label="So funktioniert der Kreislauf">
		{#snippet children(p)}
			{@const aktiv = schrittIndex(p)}
			{@const einpflanzen = segSmooth(p, 0.62, 0.78)}
			{@const wachsen = segSmooth(p, 0.74, 0.96)}
			<div class="kreis">
				<div class="inhalt kreis__raster">
					<div class="kreis__text">
						<p class="eyebrow eyebrow--gelb">So funktioniert&rsquo;s</p>
						<h2 class="h2">Ein Karton.<br />Mehrere Runden.<br />Ein geplantes Ende.</h2>
						<div class="kreis__schritte">
							{#each schritte as s, i (s.nr)}
								<article
									class="schritt"
									class:schritt--aktiv={i === aktiv}
									style="opacity: {i === aktiv ? 1 : 0.22}"
								>
									<span class="schritt__nr">{s.nr}</span>
									<div>
										<h3 class="schritt__titel">{s.titel}</h3>
										{#if i === aktiv}
											<p class="schritt__text">{s.text}</p>
										{/if}
									</div>
								</article>
							{/each}
						</div>
					</div>

					<div class="kreis__buehne">
						<div class="kreis__wiese" aria-hidden="true">
							{#each ['ysop', 'sonnenhut', 'esparsette', 'klee', 'fenchel'] as b, i (b)}
								<img
									src="{base}/assets/blumen/{b}-gelb.png"
									alt=""
									class="kreis__blume"
									style="
										left: {8 + i * 19}%;
										height: {52 + (i % 3) * 14}%;
										transform: scaleY({segSmooth(wachsen, i * 0.12, i * 0.12 + 0.55)});
										opacity: {seg(wachsen, i * 0.12, i * 0.12 + 0.3)};
									"
								/>
							{/each}
						</div>
						<div
							class="kreis__karton"
							style="transform: translateY({einpflanzen * 26}%) scale({1 - einpflanzen * 0.12}); opacity: {1 -
								einpflanzen * 0.35}"
						>
							<Karton3D
								yaw={lerp(-30, 320, segSmooth(p, 0, 0.62))}
								pitch={lerp(10, 22, segSmooth(p, 0, 0.62))}
								zyklen={aktiv === 0 ? 1 : aktiv === 1 ? 2 : aktiv === 2 ? 4 : 5}
							/>
						</div>
						<img
							class="kreis__biene"
							src="{base}/assets/biene.png"
							alt=""
							style="opacity: {fadeWindow(p, 0.82, 1.01, 0.12)}; transform: translate({lerp(
								60,
								0,
								segSmooth(p, 0.82, 0.95)
							)}px, {lerp(-40, 0, segSmooth(p, 0.82, 0.95))}px)"
						/>
						<div class="kreis__boden" style="opacity: {einpflanzen}"></div>
					</div>
				</div>

				<div class="kreis__punkte" aria-hidden="true">
					{#each schritte as s, i (s.nr)}
						<span class="punkt" class:punkt--aktiv={i === aktiv}></span>
					{/each}
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Sortiment ========== -->
<section class="sektion sortiment" id="sortiment">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Die Saatgutmischung im Karton</p>
		<h2 class="h2" use:reveal>Nicht jede Blüte hilft Bienen.<br />Diese fünf schon.</h2>
		<p class="lead" use:reveal>
			Zusammengestellt nach Nutzen für Bestäuber, nicht nach Aussehen. Grundlage ist das
			BMLEH-Pflanzenlexikon &bdquo;Pflanzen, die Bestäuber lieben&ldquo;.
		</p>

		<div class="sortiment__raster">
			{#each blumen as b, i (b.id)}
				<article class="blume karte" use:reveal style="transition-delay: {i * 70}ms">
					<div class="blume__bild">
						<img src="{base}/assets/blumen/{b.id}.png" alt="Botanische Zeichnung: {b.name}" />
					</div>
					<h3 class="h3">{b.name}</h3>
					<p class="blume__fakt muted">{b.fakt}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ========== Journey-Teaser ========== -->
<section class="teaser dark">
	<img class="teaser__bild" src="{base}/assets/billboard-stadt.jpg" alt="" />
	<div class="teaser__schleier"></div>
	<div class="inhalt teaser__inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Customer Journey</p>
		<h2 class="display teaser__titel" use:reveal>Begleite Mia<br />durch den Kreislauf.</h2>
		<p class="lead" use:reveal>
			Vom Instagram-Post bis zur blühenden Box auf dem Balkon: Erlebe alle fünf Schritte der
			Customer Journey als Scroll-Erlebnis.
		</p>
		<a class="btn" href="{base}/journey" use:reveal>Journey starten</a>
	</div>
</section>

<!-- ========== 2030-Teaser ========== -->
<section class="sektion zukunft">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Future Scenario 2030</p>
		<h2 class="h2" use:reveal>Wo Beeyond 2030 steht</h2>
		<div class="zukunft__raster">
			{#each ziele as z (z.wert)}
				<div class="zukunft__zahl" use:reveal>
					<span class="stat__wert">{z.wert}</span>
					<span class="stat__text">{z.text}</span>
				</div>
			{/each}
		</div>
		<a class="btn btn--ghost zukunft__cta" href="{base}/future" use:reveal>Zum Zielbild 2030</a>
	</div>
</section>

<style>
	.gelb {
		color: var(--gelb);
	}

	/* Hero */
	.hero {
		position: relative;
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		overflow: hidden;
		background:
			radial-gradient(120% 90% at 70% 10%, #23200e 0%, transparent 60%),
			var(--schwarz);
	}
	.hero__blume {
		position: absolute;
		bottom: -4%;
		opacity: 0.16;
		pointer-events: none;
		animation: wiegen 9s ease-in-out infinite;
		transform-origin: bottom center;
	}
	.hero__blume--links {
		left: -2%;
		height: 68%;
	}
	.hero__blume--rechts {
		right: 1%;
		height: 82%;
		animation-delay: -4s;
	}
	@keyframes wiegen {
		0%,
		100% {
			rotate: -1.6deg;
		}
		50% {
			rotate: 1.6deg;
		}
	}
	.hero__flug {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	.hero__biene {
		position: absolute;
		width: clamp(44px, 5vw, 66px);
		left: 0;
		top: 0;
		pointer-events: none;
		animation: flugbahn 18s ease-in-out infinite;
	}
	@keyframes flugbahn {
		0% {
			left: -8%;
			top: 64%;
			opacity: 0;
		}
		6% {
			opacity: 1;
		}
		16% {
			left: 16%;
			top: 36%;
		}
		34% {
			left: 41%;
			top: 58%;
		}
		48% {
			left: 60%;
			top: 26%;
		}
		60% {
			left: 57%;
			top: 55%;
		}
		70% {
			left: 64%;
			top: 36%;
		}
		84% {
			left: 84%;
			top: 38%;
		}
		96% {
			opacity: 1;
		}
		100% {
			left: 104%;
			top: 36%;
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.hero__biene {
			animation: none;
			left: 62%;
			top: 32%;
		}
	}
	.hero__inhalt {
		position: relative;
		z-index: 1;
		padding-block: 8rem 6rem;
		width: 100%;
	}
	.hero__lead {
		margin-top: 1.6rem;
	}
	.hero__aktionen {
		margin-top: 2.4rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.9rem;
	}
	.hero__hinweis {
		position: absolute;
		bottom: 1.6rem;
		left: 50%;
		translate: -50% 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.7rem;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: rgba(254, 255, 254, 0.5);
	}
	.hero__hinweis span {
		width: 1px;
		height: 2.6rem;
		background: linear-gradient(var(--gelb), transparent);
		animation: faden 2s ease-in-out infinite;
	}
	@keyframes faden {
		0%,
		100% {
			opacity: 0.35;
		}
		50% {
			opacity: 1;
		}
	}

	/* Statistik-Leiste */
	.stats {
		background: var(--gelb);
		color: var(--schwarz);
		padding-block: clamp(2.5rem, 5vw, 4rem) 1.2rem;
	}
	.stats__raster {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}
	.stat {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.stat__wert {
		font-size: clamp(2rem, 3.6vw, 3rem);
		font-weight: 800;
		line-height: 1;
	}
	.stat__text {
		font-size: 0.9rem;
		font-weight: 600;
		line-height: 1.4;
		max-width: 15rem;
	}
	.stats__quelle {
		margin-top: 1.6rem;
		font-size: 0.72rem;
		opacity: 0.65;
	}

	/* Markenidee */
	.idee__karten {
		margin-top: 3rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
	}
	.idee .karte {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		align-items: flex-start;
	}

	/* Kreislauf */
	.kreis {
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		position: relative;
		background:
			radial-gradient(90% 70% at 75% 85%, #201d0c 0%, transparent 65%),
			var(--schwarz);
	}
	.kreis__raster {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		align-items: center;
		gap: clamp(1.5rem, 4vw, 4rem);
		width: 100%;
	}
	.kreis__schritte {
		margin-top: 2rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.schritt {
		display: flex;
		gap: 0.9rem;
		align-items: baseline;
		transition: opacity 0.3s ease;
	}
	.schritt__nr {
		font-weight: 800;
		color: var(--gelb);
		font-size: 0.85rem;
		flex: none;
	}
	.schritt__titel {
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 1.02rem;
	}
	.schritt__text {
		margin-top: 0.3rem;
		font-size: 0.92rem;
		color: rgba(254, 255, 254, 0.72);
		max-width: 26rem;
	}
	.kreis__buehne {
		position: relative;
		height: min(58vh, 480px);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.kreis__karton {
		position: relative;
		z-index: 2;
	}
	.kreis__wiese {
		position: absolute;
		inset: auto 0 8%;
		height: 84%;
		z-index: 1;
		pointer-events: none;
	}
	.kreis__blume {
		position: absolute;
		bottom: 0;
		width: auto;
		transform-origin: bottom center;
		opacity: 0.9;
	}
	.kreis__biene {
		position: absolute;
		top: 6%;
		right: 12%;
		width: 64px;
		z-index: 3;
	}
	.kreis__boden {
		position: absolute;
		inset-inline: -8%;
		bottom: 4%;
		height: 4px;
		border-radius: 999px;
		background: linear-gradient(90deg, transparent, rgba(254, 215, 23, 0.6), transparent);
		z-index: 0;
	}
	.kreis__punkte {
		position: absolute;
		bottom: 1.4rem;
		left: 50%;
		translate: -50% 0;
		display: flex;
		gap: 0.55rem;
	}
	.punkt {
		width: 8px;
		height: 8px;
		border-radius: 999px;
		background: rgba(254, 255, 254, 0.25);
		transition: background 0.3s ease, scale 0.3s ease;
	}
	.punkt--aktiv {
		background: var(--gelb);
		scale: 1.3;
	}

	/* Sortiment */
	.sortiment__raster {
		margin-top: 3rem;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 1.1rem;
	}
	.blume {
		text-align: center;
		transition:
			transform 0.35s ease,
			box-shadow 0.35s ease,
			opacity 0.8s cubic-bezier(0.2, 0.6, 0.2, 1);
	}
	.blume:hover {
		transform: translateY(-6px);
		box-shadow: var(--schatten);
	}
	.blume__bild {
		height: 11rem;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		margin-bottom: 1rem;
	}
	.blume__bild img {
		max-height: 100%;
		width: auto;
		max-width: 80%;
	}
	.blume__fakt {
		margin-top: 0.5rem;
		font-size: 0.85rem;
		line-height: 1.5;
	}

	/* Journey-Teaser */
	.teaser {
		position: relative;
		min-height: 82vh;
		display: flex;
		align-items: center;
		overflow: hidden;
	}
	.teaser__bild {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 40%;
	}
	.teaser__schleier {
		position: absolute;
		inset: 0;
		background: linear-gradient(100deg, rgba(11, 11, 11, 0.92) 25%, rgba(11, 11, 11, 0.45) 70%);
	}
	.teaser__inhalt {
		position: relative;
		z-index: 1;
		padding-block: 6rem;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.4rem;
	}
	.teaser__titel {
		font-size: clamp(2.2rem, 5.5vw, 4.4rem);
	}

	/* 2030 */
	.zukunft__raster {
		margin-top: 2.6rem;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}
	.zukunft__zahl {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding-top: 1.2rem;
		border-top: 3px solid var(--gelb);
	}
	.zukunft__cta {
		margin-top: 2.6rem;
	}

	@media (max-width: 980px) {
		.stats__raster,
		.zukunft__raster {
			grid-template-columns: repeat(2, 1fr);
		}
		.sortiment__raster {
			grid-template-columns: repeat(2, 1fr);
		}
		.kreis__raster {
			grid-template-columns: 1fr;
			align-content: center;
			gap: 0.5rem;
		}
		.kreis__buehne {
			order: -1;
			height: min(38vh, 320px);
			--karton-b: 220px;
			--karton-h: 160px;
		}
		.kreis__text .h2 {
			font-size: 1.35rem;
		}
		.kreis__schritte {
			margin-top: 1rem;
			gap: 0.5rem;
		}
		.schritt__text {
			font-size: 0.85rem;
		}
	}
	@media (max-width: 640px) {
		.idee__karten {
			grid-template-columns: 1fr;
		}
		.sortiment__raster {
			grid-template-columns: 1fr 1fr;
		}
		.hero__blume--links {
			display: none;
		}
		.hero__blume--rechts {
			height: 44%;
			right: -24%;
			opacity: 0.12;
		}
	}
</style>
