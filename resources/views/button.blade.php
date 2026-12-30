@props([
	'icon' => null,
	'icon_end' => null,
	'label' => null,
])

@php
	$classes = [
		'btn-'.$appearance,
		'theme-'.$theme,
		$sizeClass,
		$span ? 'w-100' : null,
		!$label && $slot->isEmpty() ? 'btn-icon' : null,
	];
	$href = $attributes->get('href');
@endphp

@if ($href)
	<a {{ $attributes->class($classes) }}>
		@if($icon)
			<x-ui-icon :name="$icon" />
		@endif

		{{ $label }}
		{{ $slot }}

		@if($icon_end)
			<x-ui-icon :name="$icon_end" />
		@endif
	</a>
@else
	<button type="{{ $type }}" {{ $attributes->class($classes) }}>
		@if($icon)
			<x-ui-icon :name="$icon" />
		@endif

		{{ $label }}
		{{ $slot }}

		@if($icon_end)
			<x-ui-icon :name="$icon_end" />
		@endif
	</button>
@endif
