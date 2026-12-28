@props([
	'icon' => null,
	'icon_end' => null,
	'id' => null,
	'label' => null,
	'required' => false,
	'hint' => null,
	'name' => '',
	'value' => '',
	'source' => '',
	'minLength' => 1,
	'lookup' => false,
])

@php
	if (!$id) {
		$id = 'ac'.uniqid();
	}
@endphp

<div
	class="form-field autocomplete"
	x-data="autocomplete({{ \Illuminate\Support\Js::from($source) }}, {{ (int) $minLength }}, {{ \Illuminate\Support\Js::from(__('klementine-ui::components.autocomplete.no_results')) }}, {{ $lookup ? 'true' : 'false' }}, {{ \Illuminate\Support\Js::from($lookup ? (string) $value : '') }})"
>
	@if ($label)
		<x-ui-label :text="$label" :required="$required" :for="$id" />
	@endif

	<div class="autocomplete__field">
		@if ($lookup)
			<input type="hidden" name="{{ $name }}" value="{{ $value }}" x-ref="value">
		@endif

		<div class="form-control form-adorn">
			@if ($icon)
				<x-ui-icon :name="$icon" />
			@endif

			<input
				x-ref="field"
				{{ $attributes->class(['form-ghost']) }}
				type="text"
				autocomplete="off"
				@unless ($lookup) name="{{ $name }}" @endunless
				value="{{ $lookup ? '' : $value }}"
				id="{{ $id }}"
				@required($required)
			>

			@if ($icon_end)
				<x-ui-icon :name="$icon_end" />
			@endif

			@if ($lookup)
				<button
					type="button"
					class="btn-icon autocomplete__clear"
					@if ($value === '') hidden @endif
					x-bind:hidden="selectedId === ''"
					x-on:click="clearSelection()"
					aria-label="{{ __('klementine-ui::components.autocomplete.clear') }}"
				>
					<x-ui-icon name="close" />
				</button>
			@endif
		</div>

		<div class="autocomplete__results" x-ref="results"></div>
	</div>

	@if ($hint)
		<div class="form-text">{{ $hint }}</div>
	@endif

	@if ($name !== '')
		<div class="invalid-feedback" data-field-message="{{ $name }}"></div>
	@endif
</div>
