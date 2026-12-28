@props([
	'hint' => null,
	'id' => null,
	'label' => '',
	'name' => 'field',
	'required' => false,
])

@php
	$tagValueId = 'tags_'.uniqid();

	if (!$id) {
		$id = $tagValueId;
	}

	$params = [
		'source' => $source,
		'valuesdataid' => $tagValueId,
	];
@endphp

<div class="form-field">
	@if ($label)
		<x-ui-label :text="$label" :required="$required" :for="$id" />
	@endif

	<input
		x-cloak
		x-data="tags({{ \Illuminate\Support\Js::from($params) }})"
		{{ $attributes->class(['form-element-autocomplete']) }}
		id="{{ $id }}"
		name="{{ $name }}"
		type="text"
		@required($required)
	>
	<script data-id="{{ $tagValueId }}" type="application/ld+json">@json($value)</script>

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif
</div>
