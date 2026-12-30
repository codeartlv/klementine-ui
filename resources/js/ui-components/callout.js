import { attributes, element } from '../helpers.js';
import icon from './icon.js';

export default function callout(data = {}) {
	data = {
		title: '',
		message: '',
		theme: 'secondary',
		...data,
	};

	const iconMap = {
		success: 'check',
		danger: 'circle-xmark',
		warning: 'exclamation-triangle',
	};

	const iconName = iconMap[data.theme] || null;
	const blacklist = ['title', 'message', 'theme'];

	let html = '';

	if (iconName) {
		html += icon({ name: iconName }).outerHTML;
	}

	html += '<div>';

	if (data.title) {
		html += `<strong>${data.title}</strong>`;
	}

	html += `${data.message}</div>`;

	return element(`<div class="alert theme-${data.theme}" role="alert"${attributes(data, blacklist)}>${html}</div>`);
}
