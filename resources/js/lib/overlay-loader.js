import axios from 'axios';
import { Dialog as BootstrapDialog, Drawer as BootstrapDrawer, Menu, Tooltip } from 'bootstrap';
import { initDatepicker } from './datepicker.js';
import { EventEmitter, addSpinner, translate } from '../helpers.js';

import button from '../ui-components/button.js';
import callout from '../ui-components/callout.js';

function pluginFor(kind) {
	return kind === 'drawer' ? BootstrapDrawer : BootstrapDialog;
}

function eventName(kind, name) {
	return `${name}.bs.${kind}`;
}

function isOverlayElement(node, kind) {
	return node instanceof HTMLDialogElement && node.classList.contains(kind);
}

export function overlayShell(kind, data = {}) {
	data = {
		label: '',
		placement: 'end',
		scrollable: true,
		...data,
	};

	const dialog = document.createElement('dialog');
	dialog.className = kind === 'drawer' ? `drawer drawer-${data.placement}` : 'dialog';

	if (kind === 'dialog' && data.scrollable) {
		dialog.classList.add('dialog-scrollable');
	}

	if (data.label) {
		dialog.setAttribute('aria-label', data.label);
	}

	const header = document.createElement('div');
	header.className = kind === 'drawer' ? 'drawer-header' : 'dialog-header';

	const title = document.createElement(kind === 'drawer' ? 'h5' : 'h1');
	title.className = kind === 'drawer' ? 'drawer-title' : 'dialog-title';
	title.textContent = data.label || '';
	header.appendChild(title);

	const close = document.createElement('button');
	close.type = 'button';
	close.className = 'btn-close';
	close.setAttribute('data-bs-dismiss', kind);
	close.setAttribute('aria-label', translate('klementine-ui::components.overlay.close', 'Close'));
	header.appendChild(close);

	const body = document.createElement('div');
	body.className = kind === 'drawer' ? 'drawer-body' : 'dialog-body';

	dialog.append(header, body);

	dialog.appendContent = (node) => {
		body.appendChild(node);
	};

	return dialog;
}

export default class OverlayLoader {
	#events = new EventEmitter();
	#kind;
	#globalKey;
	#cssPrefix;

	constructor(params = {}, config = {}) {
		this.id = params.id;
		this.caption = params.caption;
		this.overlayElement = null;
		this.loadingOverlay = null;

		this.#kind = config.kind || 'dialog';
		this.#globalKey = config.globalKey || 'ActiveOverlayInstance';
		this.#cssPrefix = config.cssPrefix || 'overlay';
	}

	on(...args) {
		return this.#events.on(...args);
	}

	trigger(...args) {
		return this.#events.trigger(...args);
	}

	showLoading() {
		if (this.loadingOverlay) return;

		this.loadingOverlay = document.createElement('div');
		this.loadingOverlay.classList.add('window-overlay');
		addSpinner(this.loadingOverlay, 'xl', 'white');

		document.body.appendChild(this.loadingOverlay);
		this.loadingOverlay.offsetHeight;
		this.loadingOverlay.style.opacity = '1';
	}

	hideLoading() {
		if (!this.loadingOverlay) return;

		this.loadingOverlay.style.opacity = '0';

		const overlayToRemove = this.loadingOverlay;
		this.loadingOverlay = null;

		setTimeout(() => overlayToRemove.remove(), 250);
	}

	close() {
		return new Promise((resolve, reject) => {
			if (!this.overlayElement) {
				reject();
				return;
			}

			const overlayEl = this.overlayElement;
			const hiddenEvent = eventName(this.#kind, 'hidden');
			const onHide = () => {
				overlayEl.removeEventListener(hiddenEvent, onHide);
				resolve();
			};

			overlayEl.addEventListener(hiddenEvent, onHide);
			pluginFor(this.#kind).getOrCreateInstance(overlayEl).hide();
		});
	}

	_applyOptions(overlayEl, options) {
		if (!options.animations) {
			overlayEl.classList.add(this.#kind === 'drawer' ? 'drawer-instant' : 'dialog-instant');
		}

		if (this.#kind === 'dialog' && options.scrollable) {
			overlayEl.classList.add('dialog-scrollable');
		}

		const instance = pluginFor(this.#kind).getOrCreateInstance(overlayEl, {
			backdrop: options.autoclose ? true : 'static',
		});

		return instance;
	}

	_getShellData() {
		return { label: this.caption };
	}

	#parseResponse(htmlString) {
		const template = document.createElement('template');
		template.innerHTML = htmlString.trim();

		const existingOverlay = template.content.querySelector(`dialog.${this.#kind}`);

		if (existingOverlay) {
			return existingOverlay;
		}

		const overlayEl = overlayShell(this.#kind, this._getShellData());

		while (template.content.firstChild) {
			overlayEl.appendContent(template.content.firstChild);
		}

		return overlayEl;
	}

	#buildErrorOverlay(message) {
		const overlayEl = overlayShell(this.#kind, {
			label: translate('klementine-ui::components.overlay.error_title', 'Error'),
		});
		overlayEl.appendContent(callout({ message, theme: 'danger' }));

		const footer = document.createElement('div');
		footer.className = this.#kind === 'drawer' ? 'drawer-footer' : 'dialog-footer';
		footer.appendChild(button({
			label: translate('klementine-ui::components.overlay.close', 'Close'),
			theme: 'primary',
			'data-bs-dismiss': this.#kind,
		}));
		overlayEl.appendChild(footer);

		return overlayEl;
	}

	#initInjectedUi(overlayEl) {
		if (window.Alpine) {
			window.Alpine.initTree(overlayEl);
		}

		overlayEl.querySelectorAll('[data-bs-toggle="datepicker"]').forEach((element) => {
			initDatepicker(element);
		});

		overlayEl.querySelectorAll('[data-bs-toggle="menu"]').forEach((element) => {
			Menu.getOrCreateInstance(element);
		});

		overlayEl.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((element) => {
			Tooltip.getOrCreateInstance(element);
		});
	}

	#mountOverlay(overlayEl, urlOrElement) {
		if (this.id) {
			overlayEl.classList.add(`${this.#cssPrefix}--${this.id}`);
		}

		this.overlayElement = overlayEl;

		return new Promise((resolve) => {
			overlayEl.addEventListener(eventName(this.#kind, 'shown'), () => {
				this.#initInjectedUi(overlayEl);

				document.dispatchEvent(
					new CustomEvent('app:contentLoad', {
						detail: { source: this.#cssPrefix, element: overlayEl },
					}),
				);

				resolve(overlayEl);
			}, { once: true });

			overlayEl.addEventListener(eventName(this.#kind, 'hidden'), () => {
				this.trigger('close');
				window[this.#globalKey] = null;

				if (typeof urlOrElement === 'string') {
					overlayEl.remove();
				}
			});
		});
	}

	open(urlOrElement, options = {}) {
		options = {
			animations: true,
			autoclose: false,
			scrollable: this.#kind === 'dialog',
			...options,
		};

		return new Promise((resolve, reject) => {
			const processOpen = async () => {
				let overlayEl = null;

				window[this.#globalKey] = this;
				this.trigger('open');

				localStorage.setItem('revertScrollPosition', String(window.scrollY));

				try {
					if (typeof urlOrElement === 'string') {
						this.showLoading();

						let htmlString = '';

						try {
							const response = await axios.get(urlOrElement);
							htmlString = response.data;
						} catch (e) {
							const message = e.response?.data?.message || e.message;
							overlayEl = this.#buildErrorOverlay(message);
						} finally {
							this.hideLoading();
						}

						if (!overlayEl) {
							overlayEl = this.#parseResponse(htmlString);
						}

						document.body.appendChild(overlayEl);
					} else if (urlOrElement instanceof HTMLElement) {
						if (isOverlayElement(urlOrElement, this.#kind)) {
							overlayEl = urlOrElement;
						} else {
							overlayEl = overlayShell(this.#kind, this._getShellData());
							overlayEl.appendContent(urlOrElement);
							document.body.appendChild(overlayEl);
						}
					} else {
						reject(new TypeError('urlOrElement must be a URL string or HTMLElement'));
						return;
					}

					const mountPromise = this.#mountOverlay(overlayEl, urlOrElement);
					const instance = this._applyOptions(overlayEl, options);
					await instance.show();

					resolve(await mountPromise);
				} catch (e) {
					window[this.#globalKey] = null;
					reject(e);
				}
			};

			if (window[this.#globalKey]) {
				window[this.#globalKey].close().then(processOpen).catch(processOpen);
			} else {
				processOpen();
			}
		});
	}
}
