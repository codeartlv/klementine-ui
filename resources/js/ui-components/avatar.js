import { attributes, element } from './../helpers.js';

export default function avatar(data = {}) {
	data = {
		initials: '',
		image: '',
		label: '',
		...data,
	};

	const blacklist = ['initials', 'image', 'label'];
	const inner = data.image
		? `<img class="avatar-img" src="${data.image}" alt="${data.label || ''}">`
		: data.initials;

	return element(`<span class="avatar"${attributes(data, blacklist)}>${inner}</span>`);
}
