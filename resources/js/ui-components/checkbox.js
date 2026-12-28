import { attributes, element } from './../helpers.js';

export default function checkbox(data = {}) {
	data = {
		label: '',
		value: '1',
		checked: false,
		id: `chk${Math.random().toString(36).slice(2)}`,
		...data,
	};

	const blacklist = ['label'];
	const checked = data.checked ? ' checked' : '';

	return element(
		`<div class="form-field"><input type="checkbox" class="check"${checked}${attributes(data, blacklist)}>${data.label ? `<label for="${data.id}">${data.label}</label>` : ''}</div>`,
	);
}
