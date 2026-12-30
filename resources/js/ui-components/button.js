import { attributes, element } from './../helpers.js';

export default function button(data = {}) {
	data = {
		label: '',
		type: 'button',
		theme: 'primary',
		appearance: 'solid',
		...data,
	};

	const blacklist = ['label', 'theme', 'appearance'];

	return element(
		`<button type="${data.type}" class="btn-${data.appearance} theme-${data.theme}"${attributes(data, blacklist)}>${data.label}</button>`,
	);
}
