@props([
	'label' => null,
	'size' => null,
	'vertical' => false,
	'divider' => false,
])

@php
	$sizeClass = match ($size) {
		'xs' => 'btn-group-xs',
		'sm' => 'btn-group-sm',
		'lg' => 'btn-group-lg',
		default => null,
	};
@endphp

<div
	{{ $attributes->class([
		$vertical ? 'btn-group-vertical' : 'btn-group',
		$sizeClass,
		$divider ? 'btn-group-divider' : null,
	]) }}
	role="group"
	@if ($label) aria-label="{{ $label }}" @endif
>
	{{ $slot }}
</div>
