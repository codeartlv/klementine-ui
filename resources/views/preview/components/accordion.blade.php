@php
use Codeart\Klementine\View\Components\Accordion\AccordionItem;

$items = [
	new AccordionItem('First item', '<p>Accordion body one.</p>'),
	new AccordionItem('Second item', '<p>Accordion body two.</p>'),
	new AccordionItem('Third item', '<p>Accordion body three.</p>'),
];
@endphp

<h2>Accordion</h2>
<div class="component-block__body">
	<div class="base-markup">
		<pre>@php echo htmlspecialchars('<x-ui-accordion :items="$items" />'); @endphp</pre>
	</div>

	<h3>Exclusive</h3>
	<x-ui-accordion :items="$items" />

	<h3>Always open</h3>
	<x-ui-accordion :items="$items" always-open />
</div>
