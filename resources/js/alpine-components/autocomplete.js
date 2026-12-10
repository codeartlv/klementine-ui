import autoComplete from '@tarekraafat/autocomplete.js/dist/autoComplete.js';

// The results sit inside the field, so a scrolling dialog clips them.
// A popover lifts that same box into the top layer. Position it from the
// owning wa-input's box — CSS anchors are easy to attach to the wrong
// field when several autocompletes share one dialog.
const popoverResults = typeof HTMLElement !== 'undefined'
	&& typeof HTMLElement.prototype.showPopover === 'function';
let anchorSerial = 0;

export default (source = '', minLength = 1, noResults = '', lookup = false, selected = '') => ({
	engine: null,
	lookup: Boolean(lookup),
	selectedId: selected == null ? '' : String(selected),
	anchorId: null,
	inputEl: null,
	onResultsOpen: null,
	onResultsClose: null,
	onReposition: null,

	async init() {
		const field = this.$refs.field;
		const results = this.$refs.results;

		if (!source || !field || !results) {
			return;
		}

		await customElements.whenDefined('wa-input');

		if (field.updateComplete) {
			await field.updateComplete;
		}

		const input = field.shadowRoot?.querySelector('input');

		if (!(input instanceof HTMLInputElement)) {
			return;
		}

		this.inputEl = input;

		const threshold = Number(minLength) > 0 ? Number(minLength) : 1;

		if (this.lookup && this.selectedId !== '') {
			input.readOnly = true;
		}

		if (popoverResults) {
			this.anchorId = `autocomplete-anchor-${++anchorSerial}`;

			if (!field.id) {
				field.id = this.anchorId;
			} else {
				this.anchorId = field.id;
			}

			results.setAttribute('anchor', this.anchorId);
			this.onResultsOpen = (event) => {
				if (event.target !== input) {
					return;
				}

				this.presentResults();
			};
			this.onResultsClose = (event) => {
				if (event.target !== input) {
					return;
				}

				this.dismissResults();
			};
			this.onReposition = () => this.syncResultsPosition();
			input.addEventListener('open', this.onResultsOpen);
			input.addEventListener('close', this.onResultsClose);
		}

		this.engine = new autoComplete({
			selector: () => input,
			wrapper: false,
			threshold,
			debounce: 200,
			searchEngine: () => ' ',
			data: {
				cache: false,
				keys: ['value'],
				src: async (query) => (await this.fetchSuggestions({ query })) ?? [],
			},
			resultsList: {
				destination: () => results,
				position: 'beforeend',
				class: 'autocomplete__list',
				maxResults: 15,
				noResults: true,
				element: (list, data) => {
					if (data.results.length > 0 || !noResults) {
						return;
					}

					const note = document.createElement('div');
					note.className = 'autocomplete__empty';
					note.textContent = noResults;
					list.append(note);
				},
			},
			resultItem: {
				class: 'autocomplete__item',
				element: (item, data) => {
					const suggestion = data?.value;
					const label = suggestion && typeof suggestion === 'object' ? suggestion.value : suggestion;
					const meta = suggestion && typeof suggestion === 'object'
						? (suggestion.data?.meta ?? suggestion.data?.registrationNumber ?? '')
						: '';

					item.replaceChildren();

					const title = document.createElement('span');
					title.className = 'autocomplete__label';
					title.textContent = label == null ? '' : String(label);
					item.append(title);

					if (meta != null && String(meta) !== '' && String(meta) !== title.textContent) {
						const detail = document.createElement('span');
						detail.className = 'autocomplete__meta';
						detail.textContent = String(meta);
						item.append(detail);
					}
				},
			},
			events: {
				input: {
					selection: (event) => {
						this.apply(event.detail?.selection?.value, true);
					},
					clear: () => {
						if (this.lookup) {
							this.forget();
							return;
						}

						field.value = '';
					},
				},
			},
		});

		if (this.lookup && this.selectedId !== '') {
			await this.loadSelected();
		}
	},

	async fetchSuggestions(params) {
		try {
			const url = new URL(source, window.location.href);

			Object.entries(params).forEach(([key, value]) => {
				url.searchParams.set(key, value == null ? '' : String(value));
			});

			const response = await fetch(url, {
				headers: {
					Accept: 'application/json',
					'X-Requested-With': 'XMLHttpRequest',
				},
				credentials: 'same-origin',
			});

			if (!response.ok) {
				return null;
			}

			const payload = await response.json();

			return Array.isArray(payload?.suggestions) ? payload.suggestions : [];
		} catch {
			return null;
		}
	},

	async loadSelected() {
		const suggestions = await this.fetchSuggestions({ id: this.selectedId });

		if (suggestions === null) {
			return;
		}

		const suggestion = suggestions[0];

		if (!suggestion) {
			this.forget();
			return;
		}

		this.apply(suggestion, false);
	},

	apply(suggestion, announce) {
		if (!suggestion || typeof suggestion !== 'object') {
			return;
		}

		const data = suggestion.data && typeof suggestion.data === 'object'
			? { ...suggestion.data }
			: {};
		let next;

		if (this.lookup) {
			const id = data.id != null && String(data.id) !== '' ? String(data.id) : '';

			if (id === '') {
				return;
			}

			this.selectedId = id;

			if (this.$refs.value) {
				this.$refs.value.value = id;
			}

			next = suggestion.value == null ? '' : String(suggestion.value);
		} else {
			const stored = data.registrationNumber ?? data.id;
			next = stored != null && String(stored) !== '' ? String(stored) : String(suggestion.value ?? '');
		}

		const field = this.$refs.field;
		field.value = next;

		const input = field.shadowRoot?.querySelector('input');

		if (input instanceof HTMLInputElement) {
			input.value = next;

			if (this.lookup) {
				input.readOnly = true;
			}
		}

		if (announce) {
			this.emitSelect(suggestion.value, data);
		}
	},

	/**
	 * Notify listeners with the chosen label and any custom entry data.
	 */
	emitSelect(value, data) {
		const payload = {
			value: value == null ? '' : String(value),
			data: data && typeof data === 'object' ? data : {},
		};

		this.$dispatch('autocomplete-select', payload);
	},

	clearSelection() {
		this.forget();

		const field = this.$refs.field;
		const input = field?.shadowRoot?.querySelector('input');

		if (input instanceof HTMLInputElement) {
			input.value = '';
			input.focus();
		}
	},

	forget() {
		this.selectedId = '';

		if (this.$refs.value) {
			this.$refs.value.value = '';
		}

		const field = this.$refs.field;

		if (field) {
			field.value = '';
		}

		this.$dispatch('autocomplete-clear');

		const input = field?.shadowRoot?.querySelector('input');

		if (input instanceof HTMLInputElement) {
			input.readOnly = false;
		}
	},

	syncResultsPosition() {
		const field = this.$refs.field;
		const results = this.$refs.results;

		if (!(field instanceof HTMLElement) || !(results instanceof HTMLElement)) {
			return;
		}

		if (!results.matches(':popover-open')) {
			return;
		}

		const rect = field.getBoundingClientRect();
		const gap = 4;

		results.style.top = `${Math.round(rect.bottom + gap)}px`;
		results.style.left = `${Math.round(rect.left)}px`;
		results.style.width = `${Math.round(rect.width)}px`;
	},

	presentResults() {
		const results = this.$refs.results;
		const field = this.$refs.field;

		if (!(results instanceof HTMLElement) || !(field instanceof HTMLElement)) {
			return;
		}

		results.popover = 'manual';
		results.dataset.autocompleteOwner = this.anchorId || '';

		if (!results.matches(':popover-open')) {
			results.showPopover();
		}

		this.syncResultsPosition();
		window.addEventListener('resize', this.onReposition);
		document.addEventListener('scroll', this.onReposition, true);
	},

	dismissResults() {
		const results = this.$refs.results;

		if (results instanceof HTMLElement && results.matches(':popover-open')) {
			results.hidePopover();
		}

		if (this.onReposition) {
			window.removeEventListener('resize', this.onReposition);
			document.removeEventListener('scroll', this.onReposition, true);
		}
	},

	destroy() {
		const input = this.inputEl;

		if (input instanceof HTMLInputElement) {
			if (this.onResultsOpen) {
				input.removeEventListener('open', this.onResultsOpen);
			}

			if (this.onResultsClose) {
				input.removeEventListener('close', this.onResultsClose);
			}
		}

		this.dismissResults();
		this.engine?.unInit?.();
		this.engine = null;
		this.inputEl = null;
	},
});
