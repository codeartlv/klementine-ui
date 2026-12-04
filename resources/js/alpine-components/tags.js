import { parseJsonLd } from './../helpers';
import Tagify from '@yaireo/tagify';

let csrfToken = null;

export default (config = {}) => {
	let tagify = null;
	let abortController = null;
	let debounceTimer = null;
	const eventListeners = new Map();

	return {
		initialValues: [],
		params: {
			source: null,
			valuesdataid: 'tags',
			name: '',
			free: false,
			limit: 0,
			...config,
		},

		init() {
			const inputEl = this.$el;

			if (!this.params.name && inputEl.name) {
				this.params.name = inputEl.name;
			}

			inputEl.name = '';

			const script = document.querySelector(`script[data-id="${this.params.valuesdataid}"]`);
			this.initialValues = parseJsonLd(script);
			script?.remove();

			const settings = {
				duplicates: false,
				enforceWhitelist: !this.params.free,
				whitelist: this.initialValues,
				autocomplete: true,
				addTagOnBlur: false,
				userInput: true,
				editTags: false,
				pasteAsTags: false,
				dropdown: {
					fuzzySearch: !this.params.source,
					enabled: this.params.source ? 999 : true,
				},
			};

			if (this.params.limit && Number(this.params.limit) > 0) {
				settings.maxTags = Number(this.params.limit);
			}

			tagify = new Tagify(inputEl, settings);
			tagify.addTags(this.initialValues);

			if (!csrfToken) {
				csrfToken =
					document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ||
					'';
			}

			if (this.params.source) {
				tagify.on('input', (e) => {
					this.handleQuery(e.detail.value);
				});

				// Cancel any in-flight search when user selects a tag
				tagify.on('dropdown:select', () => {
					clearTimeout(debounceTimer);
					abortController?.abort();
				});

				tagify.DOM.input.addEventListener('paste', () => {
					queueMicrotask(() => {
						const v = tagify.DOM.input.textContent || '';
						this.handleQuery(v);
					});
				});

				tagify.on?.('paste', () => {
					queueMicrotask(() => {
						const v = tagify.DOM.input.textContent || '';
						this.handleQuery(v);
					});
				});
			}

			tagify.on('change', () => this.updateHiddenInputs());

			this.updateHiddenInputs();
		},

		on(event, callback) {
			if (!eventListeners.has(event)) {
				eventListeners.set(event, []);
			}
			eventListeners.get(event).push(callback);
		},

		trigger(event, ...args) {
			const listeners = eventListeners.get(event);
			if (listeners && listeners.length) {
				listeners.forEach((listener) => listener(...args));
			}
			this.$dispatch?.(event, ...args);
		},

		handleQuery(raw) {
			const value = (raw || '').trim();

			clearTimeout(debounceTimer);

			debounceTimer = setTimeout(() => {
				this.search(value);
			}, 150);
		},

		async search(value) {
			if (!value) {
				abortController?.abort();
				tagify.dropdown.hide();
				return;
			}

			abortController?.abort();
			abortController = new AbortController();

			tagify.settings.whitelist = [];
			tagify.loading(true);

			const url = new URL(this.params.source, window.location.href);
			url.searchParams.set('keyword', String(value));

			try {
				const res = await fetch(url, {
					method: 'GET',
					headers: {
						Accept: 'application/json',
						'X-CSRF-TOKEN': csrfToken,
					},
					signal: abortController.signal,
				});

				if (!res.ok) {
					throw new Error(`HTTP ${res.status}`);
				}

				const { suggestions = [] } = await res.json();

				tagify.settings.whitelist = suggestions;
				tagify.loading(false).dropdown.show(value);
			} catch (err) {
				if (err.name !== 'AbortError') {
					console.error('Tagify fetch error:', err);
					tagify.loading(false).dropdown.hide();
				}
			}
		},

		get values() {
			return tagify ? tagify.value : [];
		},

		value() {
			return this.values;
		},

		updateHiddenInputs() {
			document
				.querySelectorAll(`input[type="hidden"][data-id="${this.params.valuesdataid}"]`)
				.forEach((el) => el.remove());

			this.values
				.slice()
				.reverse()
				.forEach((tag) => {
					const input = document.createElement('input');

					input.type = 'hidden';
					input.name = `${this.params.name}[]`;
					input.dataset.id = this.params.valuesdataid;
					input.value = this.params.free
						? tag.id
							? `${tag.id}|`
							: `0|${tag.value}`
						: tag.id;

					this.$el.after(input);
				});

			this.trigger('change');
		},

		destroy() {
			clearTimeout(debounceTimer);
			abortController?.abort();
			tagify?.destroy();
		},

		clear() {
			tagify?.removeAllTags();
		},
	};
};
