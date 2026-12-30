import { Datepicker } from 'bootstrap';

const initialized = new WeakSet();

const pad = (value, length = 2) => String(value).padStart(length, '0');

const TOKEN_FORMATTERS = {
	d: (date) => pad(date.getDate()),
	j: (date) => String(date.getDate()),
	m: (date) => pad(date.getMonth() + 1),
	n: (date) => String(date.getMonth() + 1),
	Y: (date) => String(date.getFullYear()),
	y: (date) => pad(date.getFullYear() % 100),
};

const TOKEN_PATTERNS = {
	d: '(\\d{1,2})',
	j: '(\\d{1,2})',
	m: '(\\d{1,2})',
	n: '(\\d{1,2})',
	Y: '(\\d{4})',
	y: '(\\d{2})',
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const formatDate = (date, format) => {
	let output = '';

	for (let index = 0; index < format.length; index += 1) {
		const character = format[index];

		if (character === '\\' && index + 1 < format.length) {
			output += format[index + 1];
			index += 1;
			continue;
		}

		output += TOKEN_FORMATTERS[character] ? TOKEN_FORMATTERS[character](date) : character;
	}

	return output;
};

export const parseDate = (value, format) => {
	const tokens = [];
	let pattern = '^';

	for (let index = 0; index < format.length; index += 1) {
		const character = format[index];

		if (character === '\\' && index + 1 < format.length) {
			pattern += escapeRegex(format[index + 1]);
			index += 1;
			continue;
		}

		if (TOKEN_PATTERNS[character]) {
			tokens.push(character);
			pattern += TOKEN_PATTERNS[character];
			continue;
		}

		pattern += escapeRegex(character);
	}

	pattern += '$';

	const match = new RegExp(pattern).exec(value.trim());

	if (!match) {
		return null;
	}

	const parts = { Y: null, y: null, m: null, n: null, d: null, j: null };

	tokens.forEach((token, tokenIndex) => {
		parts[token] = match[tokenIndex + 1];
	});

	const year = parts.Y ? Number(parts.Y) : parts.y ? 2000 + Number(parts.y) : null;
	const month = Number(parts.m ?? parts.n);
	const day = Number(parts.d ?? parts.j);

	if (!year || !month || !day) {
		return null;
	}

	const date = new Date(year, month - 1, day);

	if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
		return null;
	}

	return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
};

const dateFormatOption = (format) => (date) => formatDate(date, format);

const selectedIso = (element, instance = null) => {
	const selected = instance?.getSelectedDates()?.[0];

	if (selected) {
		return selected;
	}

	const fromAttribute = element.getAttribute('data-bs-selected-dates');

	if (fromAttribute) {
		try {
			const dates = JSON.parse(fromAttribute);

			if (Array.isArray(dates) && typeof dates[0] === 'string') {
				return dates[0];
			}
		} catch {
			return null;
		}
	}

	return /^\d{4}-\d{2}-\d{2}$/.test(element.value) ? element.value : null;
};

export const initDatepicker = (element) => {
	const format = element.getAttribute('data-date-format') || '';
	const config = format ? { dateFormat: dateFormatOption(format) } : {};
	const existing = Datepicker.getInstance(element);

	if (existing && format && !initialized.has(element)) {
		const iso = selectedIso(element, existing);
		existing.dispose();

		if (iso) {
			element.value = iso;
		}
	} else if (!existing && format && element.value) {
		const iso = parseDate(element.value, format) || selectedIso(element);

		if (iso) {
			element.value = iso;
		}
	}

	const instance = Datepicker.getOrCreateInstance(element, config);
	initialized.add(element);

	return instance;
};

const datepickerInput = (event) => {
	const input = event.target;

	if (!(input instanceof HTMLInputElement) || input.getAttribute('data-bs-toggle') !== 'datepicker') {
		return null;
	}

	return input.getAttribute('data-date-format') ? input : null;
};

const writeIso = (event) => {
	const input = datepickerInput(event);
	const iso = input ? parseDate(input.value, input.getAttribute('data-date-format')) : null;

	if (iso) {
		input.value = iso;
	}
};

const restoreDisplay = (event) => {
	const input = datepickerInput(event);

	if (!input) {
		return;
	}

	const selected = Datepicker.getInstance(input)?.getSelectedDates()?.[0];

	if (selected) {
		const [year, month, day] = selected.split('-').map(Number);
		input.value = formatDate(new Date(year, month - 1, day), input.getAttribute('data-date-format'));
	}
};

document.addEventListener('input', writeIso, true);
document.addEventListener('blur', writeIso, true);
document.addEventListener('input', restoreDisplay);
document.addEventListener('blur', restoreDisplay);
