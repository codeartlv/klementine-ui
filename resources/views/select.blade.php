@props([
	'label' => '',
	'id' => null,
	'hint' => null,
	'placeholder' => null,
	'name' => '',
])

@php
	if (!$id) {
		$id = 'sel'.uniqid();
	}
@endphp

<div class="form-field">
	@if ($label)
		<x-ui-label :text="$label" :required="$required" :for="$id" />
	@endif

	@if ($startIcon || $endIcon)
		<div class="form-control form-adorn">
			@if($startIcon)
				<x-ui-icon :name="$startIcon" />
			@endif
			<select id="{{ $id }}" @if($name) name="{{ $name }}" @endif {{ $attributes->class(['form-ghost'])->except(['hint', 'placeholder']) }} @required($required)>
				@if($placeholder)
					<option value="">{{ $placeholder }}</option>
				@endif
				@if ($slot->isNotEmpty())
					{{ $slot }}
				@else
					@include('klementine-ui::partials.select-options', ['options' => $options])
				@endif
			</select>
			@if($endIcon)
				<x-ui-icon :name="$endIcon" />
			@endif
		</div>
	@else
		<select id="{{ $id }}" @if($name) name="{{ $name }}" @endif {{ $attributes->class(['form-control'])->except(['hint', 'placeholder']) }} @required($required)>
			@if($placeholder)
				<option value="">{{ $placeholder }}</option>
			@endif
			@if ($slot->isNotEmpty())
				{{ $slot }}
			@else
				@include('klementine-ui::partials.select-options', ['options' => $options])
			@endif
		</select>
	@endif

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif

	@if ($name)
		<div class="invalid-feedback" data-field-message="{{ $name }}"></div>
	@endif
</div>
