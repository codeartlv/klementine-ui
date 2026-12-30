@props([
	'name' => null,
])

@php
	$library = config('klementine.icons.library', 'bootstrap');
	$prefix = config('klementine.icons.prefix', 'icon-');
	$map = [
		'xmark' => 'x',
		'close' => 'x',
		'circle-xmark' => 'x-circle',
		'document' => 'file-earmark',
		'exclamation-triangle' => 'exclamation-triangle',
		'flag-checkered' => 'flag',
		'expand_more' => 'chevron-down',
		'more_horiz' => 'three-dots',
	];
	$icon = $map[$name] ?? $name;
@endphp

@if ($library === 'svg')
	<svg {{ $attributes->class(['ui-icon']) }} aria-hidden="true" data-icon="{{ $name }}">
		<use href="#{{ $prefix }}{{ $name }}"></use>
	</svg>
@else
	<i {{ $attributes->class(['bi', 'bi-'.$icon]) }} aria-hidden="true"></i>
@endif
