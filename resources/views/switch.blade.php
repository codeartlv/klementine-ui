@php
	$id = $attributes->get('id') ?: 'sw'.uniqid();
@endphp

<div class="form-field">
	<div class="switch">
		<input
			type="checkbox"
			id="{{ $id }}"
			role="switch"
			switch
			value="{{ $value }}"
			@checked($checked)
			{{ $attributes->except(['id']) }}
		>
	</div>
	@if($label)
		<label for="{{ $id }}">{{ $label }}</label>
	@endif
</div>
