@php
$themes = ['primary', 'secondary', 'success', 'warning', 'danger', 'info'];
$tokens = ['base', 'fg', 'bg', 'bg-subtle', 'border'];
@endphp

<h2>Colors</h2>
<div class="component-block__body">
	@foreach ($themes as $theme)
		<div class="preview-stack">
			<h3>{{ ucfirst($theme) }}</h3>
			<table class="color-table">
				<thead>
					<tr>
						<th>Variable</th>
						<th>Text</th>
						<th>Background</th>
						<th>Border</th>
					</tr>
				</thead>
				<tbody>
					@foreach ($tokens as $token)
						<tr>
							<td>
								<pre>--bs-{{ $theme }}-{{ $token }}</pre>
							</td>
							<td>
								<div style="color:var(--bs-{{ $theme }}-{{ $token }})">
									--bs-{{ $theme }}-{{ $token }}
								</div>
							</td>
							<td>
								<div class="color-preview" style="background-color:var(--bs-{{ $theme }}-{{ $token }})"></div>
							</td>
							<td>
								<div class="border-preview" style="border-color:var(--bs-{{ $theme }}-{{ $token }})"></div>
							</td>
						</tr>
					@endforeach
				</tbody>
			</table>
		</div>
	@endforeach
</div>
