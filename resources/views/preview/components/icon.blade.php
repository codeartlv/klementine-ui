<h2>Icon</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-icon name="upload" />'); @endphp</pre>
	</div>

	<div class="icon-grid">
		@foreach (['upload', 'calendar', 'eye', 'eye-slash', 'check', 'x', 'file-earmark', 'exclamation-triangle'] as $icon)
			<span><x-ui-icon :name="$icon" /> {{ $icon }}</span>
		@endforeach
	</div>
</div>
