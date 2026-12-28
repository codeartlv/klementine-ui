@props([
	'size' => null,
	'theme' => 'primary',
])

<div {{ $attributes->class(['spinner-border', 'text-'.$theme, $size === 'sm' ? 'spinner-border-sm' : null]) }} role="status">
	<span class="visually-hidden">Loading…</span>
</div>
