@props([
	'label' => null,
	'placement' => 'end',
])

<dialog {{ $attributes->class(['drawer', 'drawer-'.$placement]) }} @if($label) aria-label="{{ $label }}" @endif>
	@if($label)
		<div class="drawer-header">
			<h5 class="drawer-title">{{ $label }}</h5>
			<button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="{{ __('klementine-ui::components.overlay.close') }}"></button>
		</div>
	@endif

	<div class="drawer-body">
		{{ $slot }}
	</div>

	@isset($footer)
		<div class="drawer-footer">
			{{ $footer }}
		</div>
	@endisset
</dialog>
