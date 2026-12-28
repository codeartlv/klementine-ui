<h2>Buttons</h2>
<div class="component-block__body">
	<div class="subcomponent">
		<div class="base-markup">
			<pre>@php echo htmlspecialchars('<x-ui-button label="Button label" />'); @endphp</pre>
		</div>

		<table class="component-table">
			<caption>Styles</caption>
			<thead>
				<tr>
					<th>Style</th>
					<th>Primary</th>
					<th>Success</th>
					<th>Secondary</th>
					<th>Warning</th>
					<th>Danger</th>
					<th>Attribute</th>
				</tr>
			</thead>
			<tbody>
				@foreach (['solid', 'outline', 'subtle', 'text'] as $appearance)
					<tr>
						<td>{{ ucfirst($appearance) }}</td>
						@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
							<td><x-ui-button :appearance="$appearance" :theme="$theme" label="Button" /></td>
						@endforeach
						<td><pre>@php echo htmlspecialchars('appearance="'.$appearance.'"'); @endphp</pre></td>
					</tr>
				@endforeach
				<tr>
					<td>Disabled</td>
					@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
						<td><x-ui-button appearance="solid" :theme="$theme" disabled label="Button" /></td>
					@endforeach
					<td><pre>@php echo htmlspecialchars('disabled'); @endphp</pre></td>
				</tr>
			</tbody>
		</table>
	</div>

	<div class="subcomponent">
		<table class="component-table">
			<caption>Sizes</caption>
			<thead>
				<tr>
					<th>Size</th>
					<th>Preview</th>
					<th>Attribute</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Extra small</td>
					<td><x-ui-button appearance="solid" theme="primary" size="xs" label="Button" /></td>
					<td><pre>@php echo htmlspecialchars('size="xs"'); @endphp</pre></td>
				</tr>
				<tr>
					<td>Small</td>
					<td><x-ui-button appearance="solid" theme="primary" size="sm" label="Button" /></td>
					<td><pre>@php echo htmlspecialchars('size="sm"'); @endphp</pre></td>
				</tr>
				<tr>
					<td>Medium</td>
					<td><x-ui-button appearance="solid" theme="primary" label="Button" /></td>
					<td></td>
				</tr>
				<tr>
					<td>Large</td>
					<td><x-ui-button appearance="solid" theme="primary" size="lg" label="Button" /></td>
					<td><pre>@php echo htmlspecialchars('size="lg"'); @endphp</pre></td>
				</tr>
			</tbody>
		</table>
	</div>
</div>
