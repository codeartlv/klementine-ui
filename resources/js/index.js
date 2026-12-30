import Alpine from 'alpinejs';
import axios from 'axios';
import { Dialog, Drawer, Menu, Tooltip } from 'bootstrap';
import { initDatepicker } from './lib/datepicker.js';
import { configureIcons, hydrateIcons } from './ui-components/icon.js';

export class KlementineUI {
	static #instance = null;

	constructor() {
		if (KlementineUI.#instance) {
			return KlementineUI.#instance;
		}

		this.started = false;

		this.setupAlpine();
		this.setupAxios();

		KlementineUI.#instance = this;
	}

	static getInstance() {
		if (!KlementineUI.#instance) {
			new KlementineUI();
		}

		return KlementineUI.#instance;
	}

	loadAlpineComponents(modules) {
		const userPromises = Object.entries(modules).map(([path, resolver]) => {
			const componentName = path.split('/').pop().replace('.js', '');

			return resolver().then((module) => {
				window.Alpine.data(componentName, module.default);
			});
		});

		this.componentPromises.push(...userPromises);

		return this;
	}

	setupAlpine() {
		window.Alpine = Alpine;
		this.setupCallbacks = [];

		const modules = import.meta.glob('./alpine-components/*.js');

		this.componentPromises = Object.entries(modules).map(([path, resolver]) => {
			const componentName = path.split('/').pop().replace('.js', '');

			return resolver().then((module) => {
				Alpine.data(componentName, module.default);
			});
		});
	}

	configureAlpine(callback) {
		if (typeof callback === 'function') {
			this.setupCallbacks.push(callback);
		}

		return this;
	}

	configureIcons(options = {}) {
		configureIcons(options);

		return this;
	}

	setupAxios() {
		window.axios = axios;
		window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

		let token = document.head.querySelector('meta[name="csrf-token"]');

		if (token) {
			window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
		}
	}

	initBootstrap(root = document) {
		hydrateIcons(root);

		root.querySelectorAll('[data-bs-toggle="datepicker"]').forEach((element) => {
			initDatepicker(element);
		});

		root.querySelectorAll('dialog.dialog').forEach((element) => {
			Dialog.getOrCreateInstance(element);
		});

		root.querySelectorAll('dialog.drawer').forEach((element) => {
			Drawer.getOrCreateInstance(element);
		});

		root.querySelectorAll('[data-bs-toggle="menu"]').forEach((element) => {
			Menu.getOrCreateInstance(element);
		});

		root.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((element) => {
			Tooltip.getOrCreateInstance(element);
		});
	}

	start() {
		if (this.started) {
			return this;
		}

		this.started = true;

		document.addEventListener('htmx:afterSwap', (event) => {
			const target = event.detail?.target;
			this.initBootstrap(target instanceof Element ? target : document);
		});

		Promise.all(this.componentPromises).then(() => {
			this.setupCallbacks.forEach((callback) => callback(window.Alpine));

			window.Alpine.start();
			this.initBootstrap();
		});

		return this;
	}
}

const klementine = KlementineUI.getInstance();

document.querySelectorAll('[data-bs-toggle="datepicker"]').forEach((element) => {
	initDatepicker(element);
});

export default klementine;
