<?php

namespace Codeart\Klementine\View\Components;

use Illuminate\View\Component;

class Button extends Component
{
	public function __construct(
		public string $type = 'button',
		public string $label = '',
		public bool $span = false,
		public string $theme = 'primary',
		public string $appearance = 'solid',
		public ?string $size = null,
	) {
	}

	public function appearanceClass(): string
	{
		return 'btn-'.$this->appearance;
	}

	public function sizeClass(): string
	{
		return match ($this->size) {
			'xs' => 'btn-xs',
			'sm' => 'btn-sm',
			'lg' => 'btn-lg',
			default => '',
		};
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::button');
	}
}
