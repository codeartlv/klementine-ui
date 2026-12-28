<h2>Callout</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-callout title="Callout title" message="This is a callout message." />'); @endphp</pre>
	</div>

	<div class="subcomponent">
		<table class="component-table">
			<caption>Themes</caption>
			<tbody>
				@foreach (['primary', 'success', 'warning', 'secondary', 'danger'] as $theme)
					<tr>
						<td>{{ ucfirst($theme) }}</td>
						<td>
							<x-ui-callout title="Callout title" message="This is a callout message." :theme="$theme" />
						</td>
						<td>
							<pre>@php echo htmlspecialchars('theme="'.$theme.'"'); @endphp</pre>
						</td>
					</tr>
				@endforeach
			</tbody>
		</table>
	</div>
</div>
