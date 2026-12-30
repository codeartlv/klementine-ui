import OverlayLoader, { overlayShell } from '../lib/overlay-loader.js';

export function dialogShell(data = {}) {
	return overlayShell('dialog', data);
}

export default class Dialog extends OverlayLoader {
	constructor(params = {}) {
		const mergedParams = {
			id: 'dialog',
			caption: 'Dialog',
			scrollable: false,
			...params,
		};

		super(mergedParams, {
			kind: 'dialog',
			globalKey: 'ActiveDialogInstance',
			cssPrefix: 'dialog',
		});

		this.scrollable = Boolean(mergedParams.scrollable);
	}

	_getShellData() {
		return {
			...super._getShellData(),
			scrollable: this.scrollable,
		};
	}

	_applyOptions(overlayEl, options) {
		const instance = super._applyOptions(overlayEl, options);

		if (options.scrollable ?? this.scrollable) {
			overlayEl.classList.add('dialog-scrollable');
		}

		return instance;
	}
}
