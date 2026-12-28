<h2>Form group</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-form-group>...</x-ui-form-group>'); @endphp</pre>
	</div>

	<x-ui-form-group>
		<x-ui-input name="first_name" label="First name" />
		<x-ui-input name="last_name" label="Last name" />
	</x-ui-form-group>
</div>
