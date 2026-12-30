@php
	$id = $attributes->get('id') ?: 'dp'.uniqid();
	$iso = $value?->format('Y-m-d') ?? '';
	$display = ($format && $value) ? $value->format($format) : $iso;
@endphp

<div class="form-field">
	@if ($label)
		<x-ui-label :text="$label" :required="$required" :for="$id" />
	@endif

	<input
		type="text"
		class="form-control"
		id="{{ $id }}"
		name="{{ $name }}"
		value="{{ $display }}"
		data-bs-toggle="datepicker"
		autocomplete="off"
		@if ($format) data-date-format="{{ $format }}" @endif
		@if ($min) data-bs-date-min="{{ $min }}" @endif
		@if ($max) data-bs-date-max="{{ $max }}" @endif
		@if ($iso) data-bs-selected-dates='@json([$iso])' @endif
		@required($required)
		{{ $attributes->except(['id']) }}
	>

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif

	<div class="invalid-feedback" data-field-message="{{ $name }}"></div>
</div>
