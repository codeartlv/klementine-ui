@php
	$tagValueId = 'tags_'.uniqid();

	$attributes = $attributes->merge([
		'class' => 'form-element-autocomplete',
	]);

	$params = [
		'source' => $source,
		'valuesdataid' => $tagValueId,
	];

@endphp

<input x-cloak x-data="tags({{ \Illuminate\Support\Js::from($params) }})" {{ $attributes }} name="{{$name}}" label="{{$label}}" type="text" />
<script data-id="{{$tagValueId}}" type="application/ld+json">@json($value)</script>