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
		!$label ? 'btn-icon' : null,
	];
@endphp

<button type="{{ $type }}" {{ $attributes->class($classes) }}>
	@if($icon)
		<x-ui-icon :name="$icon" />
	@endif

	{{ $label }}

	@if($icon_end)
		<x-ui-icon :name="$icon_end" />
	@endif
</button>
