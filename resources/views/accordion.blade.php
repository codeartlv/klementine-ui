@php
	$group = $attributes->get('name') ?: 'acc'.uniqid();
	$alwaysOpen = $attributes->get('always-open') || $attributes->get('alwaysOpen');
@endphp

<div {{ $attributes->except(['name', 'always-open', 'alwaysOpen'])->class(['accordion']) }}>
	@foreach($items as $item)
		<details class="accordion-item" @unless($alwaysOpen) name="{{ $group }}" @endunless>
			<summary class="accordion-header">
				{{ $item->caption }}
				<svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
			</summary>
			<div class="accordion-body">
				{!! $item->contents !!}
			</div>
		</details>
	@endforeach
</div>
