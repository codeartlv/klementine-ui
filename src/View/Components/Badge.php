<?php

namespace Codeart\Klementine\View\Components;

use Illuminate\View\Component;

class Badge extends Component
{
	public function __construct(
		public string $label = '',
		public string $theme = 'primary',
		public string $appearance = 'solid',
		public bool $pill = false,
	) {
	}

	public function appearanceClass(): string
	{
		return match ($this->appearance) {
			'subtle' => 'badge-subtle',
			'outline', 'outlined' => 'badge-outline',
			default => '',
		};
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::badge');
	}
}
