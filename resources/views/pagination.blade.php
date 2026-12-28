<nav {{ $attributes->class(['ui-pagination']) }} aria-label="{{ $label }}">
	@if ($withSummary)
		<p class="ui-pagination__summary">{{ $summary() }}</p>
	@endif

	<ul @class(['pagination', 'theme-'.$theme, $size === 'sm' ? 'pagination-sm' : null, $size === 'lg' ? 'pagination-lg' : null])>
		@unless ($withoutNav)
			<li @class(['page-item', 'disabled' => $disabled || $page <= 1])>
				@if ($disabled || $page <= 1)
					<span class="page-link">Previous</span>
				@else
					<a class="page-link" href="{{ $hrefFor($page - 1) }}">Previous</a>
				@endif
			</li>
		@endunless

		@foreach ($pages() as $item)
			@if ($item === '…')
				<li class="page-item disabled"><span class="page-link">…</span></li>
			@else
				<li @class(['page-item', 'active' => (int) $item === (int) $page, 'disabled' => $disabled])>
					@if ($disabled)
						<span class="page-link">{{ $item }}</span>
					@elseif ((int) $item === (int) $page)
						<a class="page-link" href="{{ $hrefFor($item) }}" aria-current="page">{{ $item }}</a>
					@else
						<a class="page-link" href="{{ $hrefFor($item) }}">{{ $item }}</a>
					@endif
				</li>
			@endif
		@endforeach

		@unless ($withoutNav)
			<li @class(['page-item', 'disabled' => $disabled || $page >= $lastPage()])>
				@if ($disabled || $page >= $lastPage())
					<span class="page-link">Next</span>
				@else
					<a class="page-link" href="{{ $hrefFor($page + 1) }}">Next</a>
				@endif
			</li>
		@endunless
	</ul>
</nav>
