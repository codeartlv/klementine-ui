@props([
	'icon' => null,
	'icon_end' => null,
	'id' => null,
	'label' => null,
	'required' => false,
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

	@if ($icon || $icon_end || $slot->isNotEmpty())
		<div class="form-control form-adorn">
			@if($icon)
				<x-ui-icon :name="$icon" />
			@endif
			<input
				{{ $attributes->class(['form-ghost']) }}
				type="{{ $type }}"
				@if ($name !== '') name="{{ $name }}" @endif
				value="{{ $value }}"
				id="{{ $id }}"
				@required($required)
			>
			@if($icon_end)
				<x-ui-icon :name="$icon_end" />
			@endif
			{{ $slot }}
		</div>
	@else
		<input
			{{ $attributes->class(['form-control']) }}
			type="{{ $type }}"
			@if ($name !== '') name="{{ $name }}" @endif
			value="{{ $value }}"
			id="{{ $id }}"
			@required($required)
		>
	@endif

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif

	@if ($name !== '')
		<div class="invalid-feedback" data-field-message="{{ $name }}"></div>
	@endif
</div>
