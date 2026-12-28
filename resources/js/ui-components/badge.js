import { attributes, element } from './../helpers.js';

export default function badge(data = {}) {
	data = {
		label: '',
		theme: 'primary',
		appearance: 'solid',
		...data,
	};

	const appearanceClass = data.appearance === 'outline' || data.appearance === 'outlined'
		? ' badge-outline'
		: data.appearance === 'subtle'
			? ' badge-subtle'
			: '';
	const pillClass = data.pill ? ' rounded-pill' : '';
	const blacklist = ['label', 'theme', 'appearance', 'variant', 'pill'];
	const theme = data.theme || data.variant || 'primary';

	return element(
		`<span class="badge theme-${theme}${appearanceClass}${pillClass}"${attributes(data, blacklist)}>${data.label}</span>`,
	);
}
