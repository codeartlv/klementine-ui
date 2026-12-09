<form
	x-data="form"
	method="{{ $method }}"
	data-error-title="{{ __('klementine-ui::components.form.error_title') }}"
	{{ $attributes->merge(['class' => '']) }}
>
	@csrf

	{{ $slot }}
</form>