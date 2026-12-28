<span {{ $attributes->class(['avatar']) }} @if($label) aria-label="{{ $label }}" @endif>
	@if($image)
		<img class="avatar-img" src="{{ $image }}" alt="{{ $label ?? '' }}" @if($loading) loading="{{ $loading }}" @endif>
	@else
		{{ $initials }}
	@endif
</span>
