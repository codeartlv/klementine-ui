<?php

namespace Codeart\Klementine\View\Components;

use Illuminate\View\Component;

class Callout extends Component
{
	public function __construct(
		public ?string $theme = 'secondary',
		public ?string $variant = null,
		public ?string $size = null,
		public ?string $type = null,
		public ?string $message = null,
		public ?string $title = null,
	) {
		if ($this->variant) {
			$this->theme = match ($this->variant) {
				'brand', 'primary' => 'primary',
				'neutral' => 'secondary',
				default => $this->variant,
			};
		}
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::callout');
	}
}
