@props([
	'id' => null,
])

@php
	if(!$id) {
		$id = 'inp'.uniqid();
	}
@endphp

<div class="form-field">
	@if ($label)
		<x-ui-label :text="$label" :required="$required" :for="$id" />
	@endif

	<textarea class="form-control" name="{{ $name }}" id="{{ $id }}" @required($required) {{ $attributes }}>{{ $value }}</textarea>

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif

	@if ($name !== '')
		<div class="invalid-feedback" data-field-message="{{ $name }}"></div>
	@endif
</div>
