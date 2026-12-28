import { attributes, element } from '../helpers.js';
import icon from './icon.js';

export default function callout(data = {}) {
	data = {
		title: '',
		message: '',
		theme: '',
		variant: '',
		...data,
	};

	const themeMap = {
		brand: 'primary',
		primary: 'primary',
		neutral: 'secondary',
		success: 'success',
		danger: 'danger',
		warning: 'warning',
	};

	const iconMap = {
		success: 'check',
		danger: 'circle-xmark',
		warning: 'exclamation-triangle',
	};

	const theme = themeMap[data.theme || data.variant] || data.theme || data.variant || 'secondary';
	const iconName = iconMap[theme] || iconMap[data.variant] || null;
	const blacklist = ['title', 'message', 'theme', 'variant', 'size'];

	let html = '';

	if (iconName) {
		html += icon({ name: iconName }).outerHTML;
	}

	html += '<div>';

	if (data.title) {
		html += `<strong>${data.title}</strong>`;
	}

	html += `${data.message}</div>`;

	return element(`<div class="alert theme-${theme}" role="alert"${attributes(data, blacklist)}>${html}</div>`);
}
