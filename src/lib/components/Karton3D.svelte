<script lang="ts">
	import { base } from '$app/paths';

	interface Props {
		/** Drehung um die Hochachse in Grad */
		yaw?: number;
		/** Neigung nach vorn in Grad */
		pitch?: number;
		scale?: number;
		/** Anzahl abgehakter Transportzyklen (0 bis 5) auf der Seitenwand */
		zyklen?: number;
		/** Hebt den Karton leicht an und lässt ihn schweben */
		schwebt?: boolean;
	}
	let { yaw = -24, pitch = 12, scale = 1, zyklen = 2, schwebt = false }: Props = $props();
</script>

<div class="buehne" style="--yaw: {yaw}deg; --pitch: {pitch}deg; --s: {scale}">
	<div class="karton" class:karton--schwebt={schwebt}>
		<!-- Vorderseite: weißer Druck mit den Blumen der Marke -->
		<div class="flaeche flaeche--vorn">
			<div class="druck">
				<img class="druck__blume druck__blume--1" src="{base}/assets/blumen/ysop.png" alt="" />
				<img class="druck__blume druck__blume--2" src="{base}/assets/blumen/sonnenhut.png" alt="" />
				<img class="druck__blume druck__blume--3" src="{base}/assets/blumen/fenchel.png" alt="" />
				<img class="druck__biene" src="{base}/assets/biene.png" alt="" />
			</div>
			<span class="druck__wort">beeyond</span>
		</div>
		<!-- Rückseite -->
		<div class="flaeche flaeche--hinten">
			<span class="hinten__zeile">Weil auch Verpackung</span>
			<span class="hinten__zeile">Wurzeln schlagen kann.</span>
		</div>
		<!-- Seitenwand mit Zyklus-Checkboxen wie auf dem echten Karton -->
		<div class="flaeche flaeche--rechts">
			<div class="zyklen">
				{#each [1, 2, 3, 4, 5] as z (z)}
					<span class="zyklus" class:zyklus--voll={z <= zyklen}>{z <= zyklen ? '✓' : z}</span>
				{/each}
			</div>
			<p class="zyklen__text">6, Jetzt einpflanzen<br />nach Anleitung anbei</p>
		</div>
		<div class="flaeche flaeche--links">
			<p class="links__text">Mehrfach nutzbar:<br />ca. 7 bis 8 Transportzyklen</p>
		</div>
		<div class="flaeche flaeche--oben"></div>
		<div class="flaeche flaeche--unten"></div>
	</div>
</div>

<style>
	.buehne {
		perspective: 1400px;
		width: var(--karton-b, 300px);
		height: var(--karton-h, 210px);
	}
	.karton {
		position: relative;
		width: 100%;
		height: 100%;
		transform-style: preserve-3d;
		transform: scale3d(var(--s), var(--s), var(--s)) rotateX(calc(var(--pitch) * -1))
			rotateY(var(--yaw));
		transition: none;
	}
	.karton--schwebt {
		animation: schweben 5s ease-in-out infinite;
	}
	@keyframes schweben {
		0%,
		100% {
			translate: 0 0;
		}
		50% {
			translate: 0 -12px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.karton--schwebt {
			animation: none;
		}
	}

	.flaeche {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		border: 1px solid rgba(11, 11, 11, 0.18);
	}
	/* Tiefe: 190px, halbe Tiefe 95px */
	.flaeche--vorn {
		background: var(--papier);
		transform: translateZ(95px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
		overflow: hidden;
	}
	.flaeche--hinten {
		background: #c69f6b;
		transform: rotateY(180deg) translateZ(95px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.15rem;
	}
	.hinten__zeile {
		font-size: 0.72rem;
		font-weight: 700;
		color: rgba(11, 11, 11, 0.72);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.flaeche--rechts,
	.flaeche--links {
		width: 190px;
		background: #b98f5c;
		left: 50%;
		margin-left: -95px;
	}
	.flaeche--rechts {
		transform: rotateY(90deg) translateZ(calc(var(--karton-b, 300px) / 2));
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		padding: 0.8rem;
	}
	.flaeche--links {
		transform: rotateY(-90deg) translateZ(calc(var(--karton-b, 300px) / 2));
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.8rem;
	}
	.links__text {
		font-size: 0.72rem;
		font-weight: 700;
		text-align: center;
		color: rgba(11, 11, 11, 0.75);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}
	.flaeche--oben,
	.flaeche--unten {
		height: 190px;
		background: #ad8451;
		top: 50%;
		margin-top: -95px;
	}
	.flaeche--oben {
		transform: rotateX(90deg) translateZ(calc(var(--karton-h, 210px) / 2));
		background:
			linear-gradient(
				90deg,
				transparent 0 44%,
				rgba(254, 215, 23, 0.9) 44% 56%,
				transparent 56% 100%
			),
			#ad8451;
	}
	.flaeche--unten {
		transform: rotateX(-90deg) translateZ(calc(var(--karton-h, 210px) / 2));
	}

	.druck {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 0.6rem;
		padding-bottom: 2.1rem;
	}
	.druck__blume {
		height: 62%;
		width: auto;
		opacity: 0.92;
	}
	.druck__blume--2 {
		height: 44%;
	}
	.druck__blume--3 {
		height: 54%;
	}
	.druck__biene {
		position: absolute;
		top: 12%;
		right: 14%;
		width: 13%;
	}
	.druck__wort {
		position: relative;
		z-index: 1;
		font-weight: 800;
		letter-spacing: 0.05em;
		font-size: 1.05rem;
		color: var(--schwarz);
		padding-bottom: 0.55rem;
	}

	.zyklen {
		display: flex;
		gap: 0.35rem;
	}
	.zyklus {
		width: 1.5rem;
		height: 1.5rem;
		border: 2px solid rgba(11, 11, 11, 0.65);
		border-radius: 0.25rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 0.8rem;
		font-weight: 800;
		color: rgba(11, 11, 11, 0.65);
	}
	.zyklus--voll {
		background: rgba(11, 11, 11, 0.75);
		color: #e8c88f;
		border-color: rgba(11, 11, 11, 0.75);
	}
	.zyklen__text {
		font-size: 0.66rem;
		font-weight: 700;
		text-align: center;
		line-height: 1.35;
		color: rgba(11, 11, 11, 0.7);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
</style>
