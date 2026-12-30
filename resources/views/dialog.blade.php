@props([
	'label' => null,
	'scrollable' => true,
])

<dialog {{ $attributes->class(['dialog', 'dialog-scrollable' => $scrollable]) }} @if($label) aria-label="{{ $label }}" @endif>
	@if($label || isset($headerActions))
		<div class="dialog-header">
			@if($label)
				<h1 class="dialog-title">{{ $label }}</h1>
			@endif
			{{ $headerActions ?? '' }}
			<button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="{{ __('klementine-ui::components.overlay.close') }}"></button>
		</div>
	@endif

	<div class="dialog-body">
		{{ $slot }}
	</div>

	@isset($footer)
		<div class="dialog-footer">
			{{ $footer }}
		</div>
	@endisset
</dialog>
