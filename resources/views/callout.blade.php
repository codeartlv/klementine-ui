@php
	$icon = match($theme) {
		'success' => 'check',
		'danger' => 'circle-xmark',
		'warning' => 'exclamation-triangle',
		default => null,
	};
@endphp

<div {{ $attributes->class(['alert', 'theme-'.$theme]) }} role="alert">
	@if($icon)
		<x-ui-icon :name="$icon" />
	@endif

	<div>
		@if($title)
			<strong>{{ $title }}</strong>
		@endif
		{{ $message }}
		{{ $slot }}
	</div>
</div>
