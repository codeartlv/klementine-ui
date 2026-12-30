import { attributes, element } from '../helpers.js';

const BOOTSTRAP_MAP = {
	xmark: 'x',
	close: 'x',
	'circle-xmark': 'x-circle',
	document: 'file-earmark',
	'flag-checkered': 'flag',
	expand_more: 'chevron-down',
	more_horiz: 'three-dots',
};

const state = {
	library: 'bootstrap',
	prefix: 'icon-',
	fallback: true,
};

const spriteWaiters = [];
let spriteObserver = null;
let spriteTimeoutId = null;

export function configureIcons(options = {}) {
	if (options.library === 'svg' || options.library === 'bootstrap') {
		state.library = options.library;
	}

	if (typeof options.prefix === 'string' && options.prefix !== '') {
		state.prefix = options.prefix;
	}

	if (typeof options.fallback === 'boolean') {
		state.fallback = options.fallback;
	}

	return state;
}

export function getIconConfig() {
	return { ...state };
}

function bootstrapName(name) {
	return BOOTSTRAP_MAP[name] || name;
}

function symbolId(name) {
	return `${state.prefix}${name}`;
}

function hasSymbol(name) {
	return Boolean(document.getElementById(symbolId(name)));
}

function spriteReady() {
	return Boolean(
		document.getElementById('__svg__icons__dom__') ||
			document.querySelector('symbol[id]'),
	);
}

function escapeAttr(value) {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}

function bootstrapIcon(name, data = {}) {
	const icon = bootstrapName(name);
	const blacklist = ['name', 'library'];

	return element(
		`<i class="bi bi-${escapeAttr(icon)}" aria-hidden="true"${attributes(data, blacklist)}></i>`,
	);
}

function svgIcon(name, data = {}) {
	const id = escapeAttr(symbolId(name));
	const blacklist = ['name', 'library'];
	const extra = attributes(data, blacklist);

	return element(
		`<svg class="ui-icon" aria-hidden="true" data-icon="${escapeAttr(name)}"${extra}><use href="#${id}"></use></svg>`,
	);
}

function shouldUseSvg(name) {
	if (state.library !== 'svg' || !name) {
		return false;
	}

	if (!state.fallback || !spriteReady()) {
		return true;
	}

	return hasSymbol(name);
}

function replaceWithBootstrap(svg, name) {
	const data = {};

	for (const attr of svg.attributes) {
		if (attr.name === 'class' || attr.name === 'aria-hidden' || attr.name === 'data-icon') {
			continue;
		}

		data[attr.name] = attr.value;
	}

	const replacement = bootstrapIcon(name, data);

	svg.classList.forEach((className) => {
		if (className !== 'ui-icon') {
			replacement.classList.add(className);
		}
	});

	if (svg.hasAttribute('data-icon')) {
		replacement.setAttribute('data-icon', svg.getAttribute('data-icon'));
	}

	svg.replaceWith(replacement);
}

function collectIcons(root) {
	const scope = root instanceof Element || root instanceof Document ? root : document;
	const icons = [];

	if (scope instanceof Element && scope.matches('svg.ui-icon[data-icon]')) {
		icons.push(scope);
	}

	scope.querySelectorAll('svg.ui-icon[data-icon]').forEach((svg) => {
		icons.push(svg);
	});

	return icons;
}

function flushSpriteWaiters() {
	if (spriteObserver) {
		spriteObserver.disconnect();
		spriteObserver = null;
	}

	if (spriteTimeoutId) {
		clearTimeout(spriteTimeoutId);
		spriteTimeoutId = null;
	}

	const waiters = spriteWaiters.splice(0, spriteWaiters.length);
	waiters.forEach((callback) => callback());
}

function whenSpriteReady(callback) {
	if (spriteReady()) {
		callback();
		return;
	}

	spriteWaiters.push(callback);

	if (spriteObserver) {
		return;
	}

	spriteObserver = new MutationObserver(() => {
		if (spriteReady()) {
			flushSpriteWaiters();
		}
	});

	spriteObserver.observe(document.documentElement, {
		childList: true,
		subtree: true,
	});

	if (document.readyState === 'loading') {
		document.addEventListener(
			'DOMContentLoaded',
			() => {
				if (spriteReady()) {
					flushSpriteWaiters();
				}
			},
			{ once: true },
		);
	}

	spriteTimeoutId = setTimeout(() => {
		if (spriteObserver) {
			spriteObserver.disconnect();
			spriteObserver = null;
		}

		spriteTimeoutId = null;
		spriteWaiters.splice(0, spriteWaiters.length);
	}, 3000);
}

export function hydrateIcons(root = document) {
	if (state.library !== 'svg' || !state.fallback) {
		return;
	}

	if (!spriteReady()) {
		whenSpriteReady(() => hydrateIcons(root));
		return;
	}

	collectIcons(root).forEach((svg) => {
		const name = svg.getAttribute('data-icon');

		if (!name || hasSymbol(name)) {
			return;
		}

		replaceWithBootstrap(svg, name);
	});
}

export default function icon(data = {}) {
	data = {
		name: '',
		...data,
	};

	if (shouldUseSvg(data.name)) {
		return svgIcon(data.name, data);
	}

	return bootstrapIcon(data.name, data);
}
