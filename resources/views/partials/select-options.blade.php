@foreach ($options as $item)
	@if (method_exists($item, 'options'))
		<optgroup label="{{ $item->label }}">
			@foreach ($item->options() as $option)
				<option value="{{ $option->value }}" @disabled($option->disabled) @selected($option->selected)>{{ $option->label }}</option>
			@endforeach
		</optgroup>
	@else
		<option value="{{ $item->value }}" @disabled($item->disabled) @selected($item->selected)>{{ $item->label }}</option>
	@endif
@endforeach
