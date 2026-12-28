import OverlayLoader, { overlayShell } from '../lib/overlay-loader.js';

export function drawerShell(data = {}) {
	return overlayShell('drawer', data);
}

export default class Drawer extends OverlayLoader {
	constructor(params = {}) {
		const mergedParams = {
			id: 'drawer',
			caption: 'Drawer',
			...params,
		};

		super(mergedParams, {
			kind: 'drawer',
			globalKey: 'ActiveDrawerInstance',
			cssPrefix: 'drawer',
		});
	}

	_getShellData(options = {}) {
		const data = super._getShellData(options);

		if (options.placement) {
			data.placement = options.placement;
		}

		return data;
	}

	_applyOptions(overlayEl, options) {
		const instance = super._applyOptions(overlayEl, options);

		if (options.placement) {
			overlayEl.classList.remove('drawer-start', 'drawer-end', 'drawer-top', 'drawer-bottom');
			overlayEl.classList.add(`drawer-${options.placement}`);
		}

		return instance;
	}
}
