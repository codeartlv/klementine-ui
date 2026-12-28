import OverlayLoader, { overlayShell } from '../lib/overlay-loader.js';

export function dialogShell(data = {}) {
	return overlayShell('dialog', data);
}

export default class Dialog extends OverlayLoader {
	constructor(params = {}) {
		const mergedParams = {
			id: 'dialog',
			caption: 'Dialog',
			...params,
		};

		super(mergedParams, {
			kind: 'dialog',
			globalKey: 'ActiveDialogInstance',
			cssPrefix: 'dialog',
		});
	}
}
