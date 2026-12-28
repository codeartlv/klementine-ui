import { attributes, element } from '../helpers.js';

export default function spinner(data = {}) {
	data = {
		theme: 'primary',
		...data,
	};

	const sizeClass = data.size === 'sm' ? ' spinner-border-sm' : '';
	const blacklist = ['theme', 'size'];

	return element(
		`<div class="spinner-border text-${data.theme}${sizeClass}" role="status"${attributes(data, blacklist)}><span class="visually-hidden">Loading…</span></div>`,
	);
}
