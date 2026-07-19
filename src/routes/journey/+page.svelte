<script lang="ts">
	import { base } from '$app/paths';
	import ScrubScene from '$lib/scrub/ScrubScene.svelte';
	import Karton3D from '$lib/components/Karton3D.svelte';
	import { fadeWindow, seg, segSmooth, lerp } from '$lib/scrub/scrub';
	import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
	<title>Customer Journey mit Mia, Beeyond</title>
	<meta
		name="description"
		content="Begleite Mia durch alle fünf Phasen der Beeyond Customer Journey: vom Instagram-Post bis zur blühenden Box auf dem Balkon."
	/>
</svelte:head>

<!-- ========== Intro ========== -->
<header class="intro dark">
	<div class="inhalt intro__inhalt">
		<p class="eyebrow eyebrow--gelb" use:reveal>Customer Journey</p>
		<h1 class="display" use:reveal>Mias Weg<br />durch den Kreislauf.</h1>
		<p class="lead" use:reveal>
			Mia lebt urban, hat einen Balkon statt Garten und wenig Fachwissen über Pflanzen. Sie möchte
			Pflanzen kaufen, die Bienen helfen, und eine Verpackung, die danach nicht einfach zu Abfall
			wird. Scroll dich durch ihre fünf Phasen, jede Szene ist ein Schritt.
		</p>
		<div class="intro__hinweis" aria-hidden="true">
			<span></span>
			Scrollen, um zu starten
		</div>
	</div>
</header>

<!-- ========== Phase 1: Aufmerksamkeit ========== -->
<div class="dark">
	<ScrubScene length={4.5} label="Phase 1: Aufmerksamkeit">
		{#snippet children(p)}
			<div class="szene szene--1">
				<div class="inhalt szene__raster">
					<div class="buehne">
						<div
							class="handy"
							style="transform: perspective(1200px) rotateY({lerp(24, 4, segSmooth(p, 0, 0.5))}deg) rotateX({lerp(
								8,
								0,
								segSmooth(p, 0, 0.5)
							)}deg) translateY({lerp(40, 0, segSmooth(p, 0, 0.4))}px)"
						>
							<div class="handy__kerbe"></div>
							<div class="handy__schirm">
								<div class="insta">
									<div class="insta__kopf">
										<img src="{base}/assets/biene.png" alt="" />
										<div>
											<strong>beeyond</strong>
											<span>Gesponsert</span>
										</div>
									</div>
									<div class="insta__bild">
										<img src="{base}/assets/printprodukt.jpg" alt="Beeyond Box mit Blumendruck" />
										<span
											class="insta__herz"
											style="transform: translate(-50%, -50%) scale({fadeWindow(p, 0.55, 0.85, 0.12) * 1});
											opacity: {fadeWindow(p, 0.55, 0.85, 0.12)}">&#9829;</span
										>
									</div>
									<div class="insta__zeile">
										<span style="color: {p > 0.6 ? '#ff3040' : 'inherit'}">&#9829;</span>
										<span>&#9993;</span>
									</div>
									<p class="insta__text">
										<strong>beeyond</strong> Bienenfreundliche Pflanzen, geliefert in einer
										Verpackung, die sich später einpflanzen lässt. Weil auch Verpackung Wurzeln
										schlagen kann.
									</p>
								</div>
							</div>
						</div>
					</div>

					<aside class="karte tafel" style="opacity: {segSmooth(p, 0.12, 0.32)}; transform: translateY({lerp(
						30,
						0,
						segSmooth(p, 0.12, 0.32)
					)}px)">
						<p class="tafel__phase">Phase 1 von 5</p>
						<h2 class="tafel__titel">Aufmerksamkeit</h2>
						<p class="tafel__text">
							Mia sieht auf Instagram einen Post der Marke: bienenfreundliche Pflanzen mit einer
							Verpackung, die sich später einpflanzen lässt.
						</p>
						<div class="tafel__block tafel__block--pain">
							<span>Pain Point</span>
							<p>
								Unsicher, ob &bdquo;bienenfreundlich&ldquo; nur ein Marketing-Schlagwort ist oder
								wirklich etwas bewirkt.
							</p>
						</div>
						<div class="tafel__block tafel__block--loesung">
							<span>Die Beeyond Lösung</span>
							<p>
								Sachliche Kommunikation: &bdquo;Verpackung mit ökologischem Mehrwert&ldquo; statt
								pauschaler Aussagen wie &bdquo;100 % nachhaltig&ldquo;.
							</p>
						</div>
					</aside>
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Phase 2: Abwägen ========== -->
<div class="dark">
	<ScrubScene length={4.5} label="Phase 2: Abwägen">
		{#snippet children(p)}
			<div class="szene szene--2">
				<div class="inhalt szene__raster szene__raster--getauscht">
					<aside class="karte tafel" style="opacity: {segSmooth(p, 0.1, 0.3)}; transform: translateY({lerp(
						30,
						0,
						segSmooth(p, 0.1, 0.3)
					)}px)">
						<p class="tafel__phase">Phase 2 von 5</p>
						<h2 class="tafel__titel">Abwägen</h2>
						<p class="tafel__text">
							Mia schaut auf der Website, welche Pflanze zu ihrem Balkon passt, abgestimmt auf
							Standort, Platz und Blütezeit.
						</p>
						<div class="tafel__block tafel__block--pain">
							<span>Pain Point</span>
							<p>Wenig Fachwissen und unsicher, welche Art für ihren Standort geeignet ist.</p>
						</div>
						<div class="tafel__block tafel__block--loesung">
							<span>Die Beeyond Lösung</span>
							<p>
								Die Marke übernimmt die Auswahl passender Pflanzen und erklärt ihre Wirkung
								verständlich.
							</p>
						</div>
					</aside>

					<div class="buehne">
						<div
							class="browser"
							style="transform: perspective(1400px) rotateY({lerp(-16, -3, segSmooth(p, 0, 0.5))}deg) translateY({lerp(
								36,
								0,
								segSmooth(p, 0, 0.4)
							)}px)"
						>
							<div class="browser__leiste">
								<span></span><span></span><span></span>
								<div class="browser__url">beeyond.example/pflanzenfinder</div>
							</div>
							<div class="browser__seite">
								<h3>Welche Pflanze passt zu deinem Balkon?</h3>
								<div class="filter">
									{#each [
										{ frage: 'Standort', wahl: 'Sonnig', ab: 0.3 },
										{ frage: 'Platz', wahl: 'Balkonkasten', ab: 0.44 },
										{ frage: 'Blütezeit', wahl: 'Sommer bis Herbst', ab: 0.58 }
									] as f (f.frage)}
										<div class="filter__chip" class:filter__chip--aktiv={seg(p, f.ab, f.ab + 0.06) >= 1}>
											<span>{f.frage}</span>
											<strong>{f.wahl}</strong>
										</div>
									{/each}
								</div>
								<div
									class="treffer"
									style="opacity: {segSmooth(p, 0.7, 0.85)}; transform: translateY({lerp(
										20,
										0,
										segSmooth(p, 0.7, 0.85)
									)}px)"
								>
									<img src="{base}/assets/blumen/ysop.png" alt="Botanische Zeichnung: Blauer Ysop" />
									<div>
										<strong>Blauer Ysop</strong>
										<p>Passt zu Standort und Gefäß. Lange Blühdauer, robust im Kübel.</p>
										<span class="treffer__hinweis">Nahrungsquelle für heimische Bestäuberarten</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Phase 3: Kaufhandlung ========== -->
<div class="dark">
	<ScrubScene length={5} label="Phase 3: Kaufhandlung">
		{#snippet children(p)}
			<div class="szene szene--3">
				<div class="inhalt szene__raster">
					<div class="buehne buehne--karton">
						<div
							style="transform: translateY({lerp(60, 0, segSmooth(p, 0.05, 0.4))}px); opacity: {segSmooth(
								p,
								0.05,
								0.25
							)}"
						>
							<Karton3D
								yaw={lerp(-210, -18, segSmooth(p, 0.05, 0.75))}
								pitch={lerp(4, 14, segSmooth(p, 0.05, 0.75))}
								scale={lerp(0.8, 1.05, segSmooth(p, 0.05, 0.75))}
								zyklen={3}
								schwebt={p > 0.8}
							/>
						</div>
						<div
							class="preisschild"
							style="opacity: {segSmooth(p, 0.62, 0.8)}; transform: translateY({lerp(
								24,
								0,
								segSmooth(p, 0.62, 0.8)
							)}px)"
						>
							<span class="chip">&#10003;</span>
							<p>
								<strong>Mehrfach nutzbar: ca. 7 bis 8 Transportzyklen.</strong><br />
								Der Mehrwert der Mehrwegverpackung steht transparent auf der Box.
							</p>
						</div>
					</div>

					<aside class="karte tafel" style="opacity: {segSmooth(p, 0.12, 0.32)}; transform: translateY({lerp(
						30,
						0,
						segSmooth(p, 0.12, 0.32)
					)}px)">
						<p class="tafel__phase">Phase 3 von 5</p>
						<h2 class="tafel__titel">Kaufhandlung</h2>
						<p class="tafel__text">
							Mia bestellt die Pflanze und erhält sie in der wiederverwendbaren
							Transportverpackung.
						</p>
						<div class="tafel__block tafel__block--pain">
							<span>Pain Point</span>
							<p>Sie fragt sich, ob sich der höhere Preis der Mehrwegverpackung wirklich lohnt.</p>
						</div>
						<div class="tafel__block tafel__block--loesung">
							<span>Die Beeyond Lösung</span>
							<p>
								Transparente Angabe: Die Verpackung übersteht ca. 7 bis 8 Transportzyklen, das
								macht den Mehrwert konkret nachvollziehbar.
							</p>
						</div>
					</aside>
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Phase 4: Kundenbindung ========== -->
<div class="dark">
	<ScrubScene length={5} label="Phase 4: Kundenbindung">
		{#snippet children(p)}
			<div class="szene szene--4">
				<div class="inhalt szene__raster szene__raster--getauscht">
					<aside class="karte tafel" style="opacity: {segSmooth(p, 0.1, 0.3)}; transform: translateY({lerp(
						30,
						0,
						segSmooth(p, 0.1, 0.3)
					)}px)">
						<p class="tafel__phase">Phase 4 von 5</p>
						<h2 class="tafel__titel">Kundenbindung</h2>
						<p class="tafel__text">
							Mia pflegt die Pflanze auf dem Balkon und gibt die Verpackung beim nächsten Kauf
							zurück.
						</p>
						<div class="tafel__block tafel__block--pain">
							<span>Pain Point</span>
							<p>Rückgabe wirkt aufwendig, wenn kein Rückgabepunkt in der Nähe ist.</p>
						</div>
						<div class="tafel__block tafel__block--loesung">
							<span>Die Beeyond Lösung</span>
							<p>Rückgabe an den nächsten Kauf gekoppelt oder direkt einpflanzbar. Du hast die Wahl.</p>
						</div>
					</aside>

					<div class="buehne buehne--balkon">
						<div class="balkon__himmel"></div>
						<img
							class="balkon__pflanze"
							src="{base}/assets/blumen/sonnenhut-hell.png"
							alt=""
							style="transform: scaleY({lerp(0.35, 1, segSmooth(p, 0.1, 0.5))}); opacity: {segSmooth(
								p,
								0.05,
								0.2
							)}"
						/>
						<div class="balkon__topf"></div>
						<div class="balkon__gelaender" aria-hidden="true">
							{#each Array(9) as _, i (i)}
								<span></span>
							{/each}
						</div>
						<div
							class="wahl"
							style="opacity: {segSmooth(p, 0.6, 0.78)}; transform: translateY({lerp(
								24,
								0,
								segSmooth(p, 0.6, 0.78)
							)}px)"
						>
							<p class="wahl__frage">Nach der letzten Fahrt: Du hast die Wahl.</p>
							<div class="wahl__optionen">
								<span class="wahl__option" class:wahl__option--aktiv={p > 0.82}>Zurückgeben beim nächsten Kauf</span>
								<span class="wahl__option" class:wahl__option--aktiv={p > 0.88}>Direkt einpflanzen</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Phase 5: Befürwortung ========== -->
<div class="dark">
	<ScrubScene length={6.5} label="Phase 5: Befürwortung">
		{#snippet children(p)}
			<div class="szene szene--5">
				<div class="daemmerung"></div>

				<!-- Wiese: die 5 Blumen wachsen aus dem eingepflanzten Karton -->
				<div class="finale">
					<div class="finale__wiese">
						{#each [
							{ id: 'ysop', links: 30, hoehe: 66 },
							{ id: 'sonnenhut', links: 42, hoehe: 46 },
							{ id: 'esparsette', links: 51, hoehe: 72 },
							{ id: 'klee', links: 63, hoehe: 44 },
							{ id: 'fenchel', links: 70, hoehe: 62 }
						] as b, i (b.id)}
							<img
								class="finale__blume"
								src="{base}/assets/blumen/{b.id}-gelb.png"
								alt=""
								style="
									left: {b.links}%;
									height: {b.hoehe}%;
									transform: scaleY({segSmooth(p, 0.28 + i * 0.05, 0.55 + i * 0.05)});
									opacity: {seg(p, 0.28 + i * 0.05, 0.4 + i * 0.05)};
								"
							/>
						{/each}
						<div
							class="finale__karton"
							style="transform: translateX(-50%) translateY({lerp(18, 42, segSmooth(p, 0.08, 0.3))}%)"
						>
							<Karton3D yaw={-18} pitch={10} scale={0.85} zyklen={5} />
						</div>
						<img
							class="finale__biene finale__biene--1"
							src="{base}/assets/biene.png"
							alt=""
							style="opacity: {segSmooth(p, 0.62, 0.72)}; translate: {lerp(90, 0, segSmooth(p, 0.62, 0.82))}px {lerp(
								-50,
								0,
								segSmooth(p, 0.62, 0.82)
							)}px"
						/>
						<img
							class="finale__biene finale__biene--2"
							src="{base}/assets/biene.png"
							alt=""
							style="opacity: {segSmooth(p, 0.7, 0.8)}; translate: {lerp(-70, 0, segSmooth(p, 0.7, 0.9))}px {lerp(
								-30,
								0,
								segSmooth(p, 0.7, 0.9)
							)}px"
						/>
					</div>

					<!-- Mia von hinten als Silhouette am Geländer -->
					<svg
						class="finale__mia"
						viewBox="0 0 220 360"
						aria-label="Mia von hinten, sie schaut auf ihre blühende Box"
						style="opacity: {segSmooth(p, 0.45, 0.62)}; transform: translateY({lerp(
							40,
							0,
							segSmooth(p, 0.45, 0.62)
						)}px)"
					>
						<!-- Haarknoten, Kopf, Nacken, Schultern, Rücken -->
						<path
							d="M110 22 c-13 0 -22 9 -22 20 c0 6 3 12 7 15 c-2 4 -3 8 -3 12 c0 16 8 26 18 26 c10 0 18 -10 18 -26 c0 -4 -1 -8 -3 -12 c4 -3 7 -9 7 -15 c0 -11 -9 -20 -22 -20 Z"
							fill="#0b0b0b"
						/>
						<path
							d="M110 92 c-5 0 -9 4 -9 12 l0 8 c-22 4 -40 18 -46 40 l-10 44 c-2 10 2 16 10 16 l110 0 c8 0 12 -6 10 -16 l-10 -44 c-6 -22 -24 -36 -46 -40 l0 -8 c0 -8 -4 -12 -9 -12 Z"
							fill="#0b0b0b"
						/>
						<path d="M55 212 l110 0 0 148 -110 0 Z" fill="#0b0b0b" />
					</svg>

					<div class="finale__gelaender" aria-hidden="true">
						{#each Array(12) as _, i (i)}
							<span></span>
						{/each}
					</div>
				</div>

				<aside
					class="karte tafel tafel--frei"
					style="opacity: {fadeWindow(p, 0.06, 0.62, 0.08)}"
				>
					<p class="tafel__phase">Phase 5 von 5</p>
					<h2 class="tafel__titel">Befürwortung</h2>
					<p class="tafel__text">
						Nach 7 bis 8 Nutzungen pflanzt Mia den Karton mit den enthaltenen Wildblumensamen ein
						und teilt das Ergebnis auf Instagram.
					</p>
					<div class="tafel__block tafel__block--loesung">
						<span>Das Ergebnis</span>
						<p>Der Kreislauf endet im Wachsen, nicht im Müll.</p>
					</div>
				</aside>

				<div class="finale__claim" style="opacity: {segSmooth(p, 0.78, 0.9)}">
					<p class="eyebrow eyebrow--gelb">Beeyond</p>
					<p class="finale__satz">Weil auch Verpackung<br />Wurzeln schlagen kann.</p>
				</div>
			</div>
		{/snippet}
	</ScrubScene>
</div>

<!-- ========== Outro ========== -->
<section class="sektion outro">
	<div class="inhalt">
		<p class="eyebrow" use:reveal>Und jetzt du</p>
		<h2 class="h2" use:reveal>Fünf Phasen, ein Kreislauf,<br />kein Abfall.</h2>
		<p class="lead" use:reveal>
			Was Mia erlebt hat, ist das Herz der Marke: ein zirkulärer Akt, der sich selbst belohnt. Ohne
			Rückgabepflicht, ohne Kleingedrucktes, mit sichtbarem Wachstum am Ende.
		</p>
		<div class="outro__aktionen" use:reveal>
			<a class="btn" href="{base}/marke">Die Marke dahinter</a>
			<a class="btn btn--ghost" href="{base}/claims">Green Claims mit Belegen</a>
		</div>
	</div>
</section>

<style>
	/* Intro */
	.intro {
		min-height: 88vh;
		display: flex;
		align-items: center;
		background:
			radial-gradient(110% 80% at 30% 15%, #221f0d 0%, transparent 60%),
			var(--schwarz);
	}
	.intro__inhalt {
		padding-block: 9rem 5rem;
	}
	.intro .lead {
		margin-top: 1.6rem;
	}
	.intro__hinweis {
		margin-top: 3.2rem;
		display: flex;
		align-items: center;
		gap: 1rem;
		font-size: 0.72rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: rgba(254, 255, 254, 0.5);
	}
	.intro__hinweis span {
		width: 3.2rem;
		height: 1px;
		background: var(--gelb);
	}

	/* Szenen-Grundgerüst */
	.szene {
		height: 100%;
		display: flex;
		align-items: center;
		position: relative;
		overflow: hidden;
	}
	.szene__raster {
		width: 100%;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: center;
	}
	.szene__raster--getauscht {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
	}
	.buehne {
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		min-height: 60vh;
	}

	/* Textkarte neben der Szene */
	.tafel {
		background: rgba(20, 19, 10, 0.88);
		border-color: rgba(254, 215, 23, 0.22);
		backdrop-filter: blur(10px);
		color: var(--papier);
		max-width: 26rem;
	}
	.tafel__phase {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--gelb);
	}
	.tafel__titel {
		margin-top: 0.4rem;
		font-size: 1.6rem;
		font-weight: 800;
		text-transform: uppercase;
	}
	.tafel__text {
		margin-top: 0.8rem;
		font-size: 0.95rem;
		line-height: 1.6;
		color: rgba(254, 255, 254, 0.85);
	}
	.tafel__block {
		margin-top: 1rem;
		padding: 0.8rem 0.95rem;
		border-radius: 0.6rem;
		font-size: 0.88rem;
	}
	.tafel__block span {
		display: block;
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		margin-bottom: 0.3rem;
	}
	.tafel__block p {
		line-height: 1.5;
	}
	.tafel__block--pain {
		background: rgba(254, 255, 254, 0.06);
		border: 1px solid rgba(254, 255, 254, 0.14);
	}
	.tafel__block--pain span {
		color: rgba(254, 255, 254, 0.55);
	}
	.tafel__block--loesung {
		background: rgba(254, 215, 23, 0.12);
		border: 1px solid rgba(254, 215, 23, 0.4);
	}
	.tafel__block--loesung span {
		color: var(--gelb);
	}

	/* Szene 1: Handy */
	.szene--1 {
		background:
			radial-gradient(90% 80% at 30% 70%, #1c1a0c 0%, transparent 60%),
			var(--schwarz);
	}
	.handy {
		width: min(300px, 68vw);
		aspect-ratio: 9 / 18.5;
		background: #17171a;
		border-radius: 2.4rem;
		border: 1px solid rgba(254, 255, 254, 0.18);
		padding: 0.55rem;
		box-shadow: var(--schatten);
		will-change: transform;
	}
	.handy__kerbe {
		position: absolute;
		top: 0.9rem;
		left: 50%;
		translate: -50% 0;
		width: 34%;
		height: 0.7rem;
		background: #0a0a0c;
		border-radius: 999px;
		z-index: 2;
	}
	.handy__schirm {
		width: 100%;
		height: 100%;
		border-radius: 1.9rem;
		background: #fff;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.insta {
		color: #111;
	}
	.insta__kopf {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.6rem 0.8rem;
	}
	.insta__kopf img {
		width: 1.9rem;
		height: 1.9rem;
		object-fit: contain;
		border: 1px solid #eee;
		border-radius: 999px;
		padding: 0.15rem;
		background: var(--gelb);
	}
	.insta__kopf strong {
		display: block;
		font-size: 0.8rem;
		line-height: 1.1;
	}
	.insta__kopf span {
		font-size: 0.66rem;
		color: #888;
	}
	.insta__bild {
		position: relative;
		aspect-ratio: 1;
		overflow: hidden;
	}
	.insta__bild img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.insta__herz {
		position: absolute;
		top: 50%;
		left: 50%;
		font-size: 4rem;
		color: #fff;
		text-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
	}
	.insta__zeile {
		display: flex;
		gap: 0.7rem;
		padding: 0.55rem 0.8rem 0.2rem;
		font-size: 1.05rem;
	}
	.insta__text {
		padding: 0.2rem 0.8rem 0.9rem;
		font-size: 0.72rem;
		line-height: 1.45;
		color: #333;
	}

	/* Szene 2: Browser */
	.szene--2 {
		background:
			radial-gradient(90% 80% at 70% 30%, #1c1a0c 0%, transparent 60%),
			var(--schwarz);
	}
	.browser {
		width: min(560px, 90vw);
		background: #fff;
		border-radius: 0.9rem;
		overflow: hidden;
		box-shadow: var(--schatten);
		color: #151511;
		will-change: transform;
	}
	.browser__leiste {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		background: #ececec;
		padding: 0.55rem 0.8rem;
	}
	.browser__leiste span {
		width: 0.65rem;
		height: 0.65rem;
		border-radius: 999px;
		background: #d0d0d0;
	}
	.browser__url {
		margin-left: 0.6rem;
		background: #fff;
		border-radius: 999px;
		font-size: 0.72rem;
		padding: 0.25rem 0.9rem;
		color: #666;
		flex: 1;
	}
	.browser__seite {
		padding: 1.4rem 1.5rem 1.6rem;
	}
	.browser__seite h3 {
		font-size: 1.05rem;
		font-weight: 800;
	}
	.filter {
		margin-top: 1rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.filter__chip {
		border: 1.5px solid #ddd;
		border-radius: 999px;
		padding: 0.4rem 0.9rem;
		font-size: 0.78rem;
		display: flex;
		gap: 0.45rem;
		align-items: baseline;
		color: #999;
		transition: all 0.3s ease;
	}
	.filter__chip--aktiv {
		border-color: var(--schwarz);
		background: var(--gelb);
		color: var(--schwarz);
	}
	.treffer {
		margin-top: 1.2rem;
		display: flex;
		gap: 1rem;
		align-items: center;
		border: 1.5px solid var(--schwarz);
		border-radius: 0.8rem;
		padding: 0.9rem 1rem;
	}
	.treffer img {
		height: 5.4rem;
		width: auto;
	}
	.treffer strong {
		font-size: 0.95rem;
	}
	.treffer p {
		font-size: 0.8rem;
		color: #555;
		margin-top: 0.15rem;
	}
	.treffer__hinweis {
		display: inline-block;
		margin-top: 0.45rem;
		background: var(--gelb);
		font-size: 0.68rem;
		font-weight: 700;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
	}

	/* Szene 3: Karton */
	.szene--3 {
		background:
			radial-gradient(90% 80% at 35% 75%, #201d0c 0%, transparent 62%),
			var(--schwarz);
	}
	.buehne--karton {
		flex-direction: column;
		gap: 2rem;
	}
	.preisschild {
		display: flex;
		gap: 0.9rem;
		align-items: center;
		background: rgba(20, 19, 10, 0.88);
		border: 1px solid rgba(254, 215, 23, 0.35);
		border-radius: 0.9rem;
		padding: 0.9rem 1.1rem;
		max-width: 26rem;
	}
	.preisschild p {
		font-size: 0.85rem;
		line-height: 1.5;
		color: rgba(254, 255, 254, 0.85);
	}

	/* Szene 4: Balkon */
	.szene--4 {
		background: var(--schwarz);
	}
	.buehne--balkon {
		overflow: hidden;
		border-radius: var(--radius);
		min-height: 62vh;
		align-items: flex-end;
	}
	.balkon__himmel {
		position: absolute;
		inset: 0;
		background: linear-gradient(#2a2612 0%, #4d3f16 55%, #6e5619 78%, #2a2007 100%);
	}
	.balkon__pflanze {
		position: absolute;
		bottom: 24%;
		left: 30%;
		translate: -50% 0;
		height: 52%;
		transform-origin: bottom center;
		z-index: 1;
	}
	.balkon__topf {
		position: absolute;
		bottom: 15%;
		left: 30%;
		translate: -50% 0;
		width: 120px;
		height: 11%;
		background: #1d1b12;
		clip-path: polygon(0 0, 100% 0, 84% 100%, 16% 100%);
		z-index: 1;
	}
	.balkon__gelaender {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		height: 34%;
		display: flex;
		justify-content: space-around;
		border-top: 6px solid #0d0d0d;
		z-index: 2;
	}
	.balkon__gelaender span {
		width: 5px;
		background: #0d0d0d;
	}
	.wahl {
		position: absolute;
		left: 42%;
		right: 4%;
		bottom: 42%;
		z-index: 3;
		text-align: center;
	}
	.wahl__frage {
		font-weight: 700;
		font-size: 1rem;
		text-shadow: 0 2px 12px rgba(0, 0, 0, 0.6);
	}
	.wahl__optionen {
		margin-top: 0.8rem;
		display: flex;
		gap: 0.7rem;
		justify-content: center;
		flex-wrap: wrap;
	}
	.wahl__option {
		border: 1.5px solid rgba(254, 255, 254, 0.5);
		border-radius: 999px;
		padding: 0.45rem 1rem;
		font-size: 0.8rem;
		font-weight: 600;
		background: rgba(11, 11, 11, 0.55);
		transition: all 0.3s ease;
	}
	.wahl__option--aktiv {
		background: var(--gelb);
		border-color: var(--gelb);
		color: var(--schwarz);
	}

	/* Szene 5: Finale */
	.szene--5 {
		display: block;
	}
	.daemmerung {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(120% 70% at 50% 100%, #6e5619 0%, #3a2f10 45%, transparent 80%),
			linear-gradient(#0b0b0b 0%, #191507 60%, #0b0b0b 100%);
	}
	.finale {
		position: absolute;
		inset: 0;
	}
	.finale__wiese {
		position: absolute;
		inset-inline: 0;
		bottom: 10%;
		height: 62%;
	}
	.finale__blume {
		position: absolute;
		bottom: 0;
		width: auto;
		transform-origin: bottom center;
	}
	.finale__karton {
		position: absolute;
		bottom: -4%;
		left: 50%;
		--karton-b: 240px;
		--karton-h: 170px;
	}
	.finale__biene {
		position: absolute;
		width: 58px;
		height: auto;
	}
	.finale__biene--1 {
		top: 24%;
		right: 14%;
	}
	.finale__biene--2 {
		top: 38%;
		left: 13%;
		scale: -0.8 0.8;
	}
	.finale__mia {
		position: absolute;
		bottom: 0;
		left: clamp(0.5rem, 6vw, 6rem);
		height: 74%;
		z-index: 3;
		filter: drop-shadow(0 0 40px rgba(0, 0, 0, 0.6));
	}
	.finale__gelaender {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		height: 26%;
		display: flex;
		justify-content: space-around;
		border-top: 7px solid #060606;
		z-index: 4;
	}
	.finale__gelaender span {
		width: 6px;
		background: #060606;
	}
	.szene--5 .tafel--frei {
		position: absolute;
		top: 12%;
		right: var(--rand);
		z-index: 5;
	}
	.finale__claim {
		position: absolute;
		top: 14%;
		left: 50%;
		translate: -50% 0;
		text-align: center;
		z-index: 5;
		width: min(90%, 44rem);
	}
	.finale__satz {
		margin-top: 0.6rem;
		font-size: clamp(1.8rem, 4.6vw, 3.4rem);
		font-weight: 800;
		text-transform: uppercase;
		line-height: 1.1;
		text-shadow: 0 4px 30px rgba(0, 0, 0, 0.55);
	}

	/* Outro */
	.outro__aktionen {
		margin-top: 2.2rem;
		display: flex;
		gap: 0.9rem;
		flex-wrap: wrap;
	}

	/* Responsive */
	@media (max-width: 980px) {
		.szene {
			align-items: stretch;
		}
		.szene__raster,
		.szene__raster--getauscht {
			grid-template-columns: 1fr;
			gap: 0.8rem;
			align-content: end;
			padding-bottom: 1.2rem;
		}
		.buehne {
			min-height: 46vh;
			order: -1;
		}
		.tafel {
			max-width: none;
			padding: 1rem 1.1rem;
		}
		.tafel__titel {
			font-size: 1.2rem;
		}
		.tafel__text,
		.tafel__block {
			font-size: 0.82rem;
		}
		.handy {
			width: min(230px, 58vw);
		}
		.szene--5 .tafel--frei {
			position: absolute;
			top: auto;
			bottom: 1rem;
			inset-inline: var(--rand);
		}
		.finale__claim {
			top: 8%;
		}
		.finale__mia {
			height: 58%;
		}
		.buehne--balkon {
			min-height: 46vh;
		}
	}
</style>
