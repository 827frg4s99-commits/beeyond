<script lang="ts">
	import { base } from '$app/paths';
</script>

<footer class="fuss dark">
	<div class="inhalt fuss__raster">
		<div>
			<a class="fuss__marke" href="{base}/">
				<img src="{base}/assets/biene.png" alt="" />
				<span>beeyond</span>
			</a>
			<p class="fuss__claim">Weil auch Verpackung Wurzeln schlagen kann.</p>
		</div>
		<nav class="fuss__nav" aria-label="Fußnavigation">
			<a href="{base}/journey">Customer Journey</a>
			<a href="{base}/marke">Marke</a>
			<a href="{base}/claims">Green Claims</a>
			<a href="{base}/future">Future 2030</a>
		</nav>
		<div class="fuss__meta">
			<a href="mailto:hallo@beeyond.example">hallo@beeyond.example</a>
			<a href="{base}/impressum">Impressum</a>
			<a href="{base}/datenschutz">Datenschutz</a>
		</div>
	</div>
	<div class="inhalt fuss__unten">
		<p>
			Studentisches Markenprojekt, Brand University of Applied Sciences, Kurs Sustainable Brands:
			Circular Economy und Design. Kein echter Shop.
		</p>
	</div>
</footer>

<style>
	.fuss {
		padding-block: 3.5rem 2rem;
	}
	.fuss__raster {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 2rem;
		padding-bottom: 2.5rem;
		border-bottom: 1px solid var(--linie-hell);
	}
	.fuss__marke {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		font-weight: 800;
		font-size: 1.3rem;
		color: var(--papier);
	}
	.fuss__marke img {
		width: 2.1rem;
	}
	.fuss__claim {
		margin-top: 0.9rem;
		color: rgba(254, 255, 254, 0.62);
		max-width: 22rem;
	}
	.fuss__nav,
	.fuss__meta {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}
	.fuss__nav a,
	.fuss__meta a {
		color: rgba(254, 255, 254, 0.72);
		text-decoration: none;
		font-size: 0.92rem;
	}
	.fuss__nav a:hover,
	.fuss__meta a:hover {
		color: var(--gelb);
	}
	.fuss__unten {
		padding-top: 1.5rem;
	}
	.fuss__unten p {
		font-size: 0.8rem;
		color: rgba(254, 255, 254, 0.45);
	}
	@media (max-width: 720px) {
		.fuss__raster {
			grid-template-columns: 1fr;
		}
	}
</style>
