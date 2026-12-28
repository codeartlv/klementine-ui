<h2>Autocomplete</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-autocomplete name="city" source="/klementine-ui/autocomplete" />'); @endphp</pre>
	</div>

	<h3>Free text</h3>
	<x-ui-autocomplete name="city" label="City" hint="Type at least one character" :source="route('klementine-ui.autocomplete')" />

	<h3>Lookup</h3>
	<x-ui-autocomplete name="company" label="Company" lookup :source="route('klementine-ui.autocomplete')" />
</div>
