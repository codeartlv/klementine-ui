@props([
	'name' => null,
])

@php
	$map = [
		'xmark' => 'x',
		'close' => 'x',
		'circle-xmark' => 'x-circle',
		'document' => 'file-earmark',
		'exclamation-triangle' => 'exclamation-triangle',
		'flag-checkered' => 'flag',
	];
	$icon = $map[$name] ?? $name;
@endphp

<i {{ $attributes->class(['bi', 'bi-'.$icon]) }} aria-hidden="true"></i>
