@php
	$id = $attributes->get('id') ?: 'rad'.uniqid();
@endphp

<div class="form-field">
	<input
		type="radio"
		id="{{ $id }}"
		class="radio"
		value="{{ $value }}"
		@checked($checked)
		{{ $attributes->except(['id', 'hint']) }}
	>
	@if($label)
		<label for="{{ $id }}">{{ $label }}</label>
	@endif
	@if($attributes->get('hint'))
		<div class="form-text">{{ $attributes->get('hint') }}</div>
	@endif
</div>
