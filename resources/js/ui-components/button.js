import { attributes, element } from './../helpers.js';

export default function button(data = {}) {
	data = {
		label: '',
		type: 'button',
		theme: 'primary',
		appearance: 'solid',
		...data,
	};

	const blacklist = ['label', 'theme', 'appearance', 'variant'];
	const theme = data.theme || data.variant || 'primary';
	const appearance = data.appearance || 'solid';

	return element(
		`<button type="${data.type}" class="btn-${appearance} theme-${theme}"${attributes(data, blacklist)}>${data.label}</button>`,
	);
}
