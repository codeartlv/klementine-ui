<?php

namespace Codeart\Klementine\View\Components\Tag;

use Illuminate\View\Component;

class Tags extends Component
{
	public function __construct(
		public ?string $label = '',
		public ?string $name = 'field',
		public ?string $source = null,
		public array $value = [],
		public bool $required = false,
	) {
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::tags');
	}
}
