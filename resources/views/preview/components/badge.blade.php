<h2>Badge</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-badge label="Badge label" theme="primary" />'); @endphp</pre>
	</div>

	<table class="component-table">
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
			<tr>
				<td>Solid</td>
				@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
					<td><x-ui-badge :label="ucfirst($theme).' badge'" :theme="$theme" /></td>
				@endforeach
				<td><pre>@php echo htmlspecialchars('theme="primary"'); @endphp</pre></td>
			</tr>
			<tr>
				<td>Subtle</td>
				@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
					<td><x-ui-badge :label="ucfirst($theme).' badge'" :theme="$theme" appearance="subtle" /></td>
				@endforeach
				<td><pre>@php echo htmlspecialchars('appearance="subtle"'); @endphp</pre></td>
			</tr>
			<tr>
				<td>Outline</td>
				@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
					<td><x-ui-badge :label="ucfirst($theme).' badge'" :theme="$theme" appearance="outline" /></td>
				@endforeach
				<td><pre>@php echo htmlspecialchars('appearance="outline"'); @endphp</pre></td>
			</tr>
			<tr>
				<td>Pills</td>
				@foreach (['primary', 'success', 'secondary', 'warning', 'danger'] as $theme)
					<td><x-ui-badge :label="ucfirst($theme).' badge'" :theme="$theme" appearance="outline" pill /></td>
				@endforeach
				<td><pre>@php echo htmlspecialchars('pill'); @endphp</pre></td>
			</tr>
		</tbody>
	</table>
</div>
