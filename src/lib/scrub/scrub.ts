// Kleine Timeline-Helfer für Scroll-Scrub-Szenen (übernommen aus VcA-3D).

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Fortschritt innerhalb eines Teilabschnitts [a, b] von p, 0..1. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

/** Smoothstep-geglätteter Teilabschnitt. */
export const segSmooth = (p: number, a: number, b: number) => {
	const x = seg(p, a, b);
	return x * x * (3 - 2 * x);
};

/** Sichtbarkeits-Fenster: blendet bei [a..a+f] ein und bei [b-f..b] wieder aus. */
export function fadeWindow(p: number, a: number, b: number, f = 0.05): number {
	if (p <= a || p >= b) return 0;
	return Math.min(seg(p, a, a + f), 1 - seg(p, b - f, b));
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export interface CamKey {
	at: number;
	scale: number;
	x: number; // translate in % der Bildbreite
	y: number; // translate in % der Bildhöhe
}

/** Interpoliert eine Kamerafahrt über Keyframes (smoothstep pro Segment). */
export function camera(p: number, keys: CamKey[]): { scale: number; x: number; y: number } {
	if (p <= keys[0].at) return keys[0];
	const last = keys[keys.length - 1];
	if (p >= last.at) return last;
	for (let i = 0; i < keys.length - 1; i++) {
		const k0 = keys[i];
		const k1 = keys[i + 1];
		if (p >= k0.at && p <= k1.at) {
			const t = segSmooth(p, k0.at, k1.at);
			return { scale: lerp(k0.scale, k1.scale, t), x: lerp(k0.x, k1.x, t), y: lerp(k0.y, k1.y, t) };
		}
	}
	return last;
}

export const camTransform = (c: { scale: number; x: number; y: number }) =>
	`translate3d(${c.x}%, ${c.y}%, 0) scale(${c.scale})`;
