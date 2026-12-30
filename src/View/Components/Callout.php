<?php

namespace Codeart\Klementine\View\Components;

use Illuminate\View\Component;

class Callout extends Component
{
	public function __construct(
		public ?string $theme = 'secondary',
		public ?string $message = null,
		public ?string $title = null,
	) {
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::callout');
	}
}
