import { attributes, element } from '../helpers.js';

const ICON_MAP = {
	xmark: 'x',
	close: 'x',
	'circle-xmark': 'x-circle',
	document: 'file-earmark',
	'flag-checkered': 'flag',
};

export default function icon(data = {}) {
	data = {
		name: '',
		...data,
	};

	const name = ICON_MAP[data.name] || data.name;
	const blacklist = ['name'];

	return element(`<i class="bi bi-${name}" aria-hidden="true"${attributes(data, blacklist)}></i>`);
}
