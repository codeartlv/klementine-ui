<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Klementine UI — Preview</title>

	<meta name="csrf-token" content="{{ csrf_token() }}" />

	@vite([
		'resources/js/app.js',
		'resources/css/app.css',
	])

	@include('klementine-ui::preview.partials.styles')
</head>
<body>
	<div class="container">
		<header class="page-header">
			<h1>Klementine UI kit</h1>
			<x-ui-switch id="theme-toggle" label="Dark Mode" />
		</header>

		@foreach ([
			'colors',
			'avatar',
			'badge',
			'button',
			'button-group',
			'callout',
			'icon',
			'spinner',
			'checkbox',
			'radio',
			'switch',
			'accordion',
			'dialog',
			'drawer',
			'label',
			'form-group',
			'input',
			'select',
			'textarea',
			'autocomplete',
			'tags',
			'datepicker',
			'password',
			'pagination',
			'uploader',
			'form',
		] as $component)
			<div class="component-block">
				@include('klementine-ui::preview.components.' . $component)
			</div>
		@endforeach
	</div>

	@include('klementine-ui::preview.partials.scripts')
</body>
</html>
