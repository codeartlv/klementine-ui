@php
use Codeart\Klementine\View\Components\Tag\Tag;

$tags = [
	new Tag(1, 'Laravel'),
	new Tag(2, 'Bootstrap'),
];
@endphp

<h2>Tags</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-tags name="tags" :source="$url" />'); @endphp</pre>
	</div>

	<h3>Static values</h3>
	<x-ui-tags name="stack" label="Stack" :value="$tags" />

	<h3>Remote search</h3>
	<x-ui-tags name="remote" label="Search tags" :source="route('klementine-ui.tags')" />
</div>
