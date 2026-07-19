// IntersectionObserver-Action: fügt .ist-sichtbar hinzu, sobald das Element im Viewport ist.
export function reveal(node: HTMLElement, options: { once?: boolean; margin?: string } = {}) {
	const { once = true, margin = '0px 0px -12% 0px' } = options;
	node.classList.add('reveal');

	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					node.classList.add('ist-sichtbar');
					if (once) io.unobserve(node);
				} else if (!once) {
					node.classList.remove('ist-sichtbar');
				}
			}
		},
		{ rootMargin: margin }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
		}
	};
}
