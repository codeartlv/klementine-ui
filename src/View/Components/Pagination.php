<?php

namespace Codeart\Klementine\View\Components;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\View\Component;

class Pagination extends Component
{
	public function __construct(
		public mixed $paginator = null,
		public ?int $total = null,
		public ?int $page = null,
		public ?int $pageSize = null,
		public ?string $hrefTemplate = null,
		public string $theme = 'primary',
		public string $size = '',
		public ?int $siblingCount = 1,
		public bool $withEdges = false,
		public bool $withoutNav = false,
		public bool $withSummary = false,
		public bool $hideSinglePage = true,
		public bool $disabled = false,
		public ?string $label = null,
	) {
		if ($paginator instanceof Paginator) {
			$this->applyPaginator($paginator);
		}

		$this->total ??= 0;
		$this->page ??= 1;
		$this->pageSize ??= 15;
		$this->siblingCount ??= 1;
		$this->label ??= __('klementine-ui::components.pagination.label');
	}

	public function shouldRender(): bool
	{
		if (!$this->hideSinglePage) {
			return true;
		}

		return (int) $this->total > (int) $this->pageSize;
	}

	public function lastPage(): int
	{
		if ((int) $this->pageSize < 1) {
			return 1;
		}

		return max(1, (int) ceil($this->total / $this->pageSize));
	}

	/**
	 * @return list<int|string>
	 */
	public function pages(): array
	{
		$last = $this->lastPage();
		$current = max(1, min((int) $this->page, $last));
		$sibling = max(0, (int) $this->siblingCount);
		$pages = [];

		$start = max(1, $current - $sibling);
		$end = min($last, $current + $sibling);

		if ($this->withEdges && $start > 1) {
			$pages[] = 1;
			if ($start > 2) {
				$pages[] = '…';
			}
		}

		for ($i = $start; $i <= $end; $i++) {
			$pages[] = $i;
		}

		if ($this->withEdges && $end < $last) {
			if ($end < $last - 1) {
				$pages[] = '…';
			}
			$pages[] = $last;
		}

		return $pages;
	}

	public function hrefFor(int $page): string
	{
		$template = $this->hrefTemplate ?: '?page={page}';

		return str_replace('{page}', (string) $page, $template);
	}

	public function summary(): string
	{
		if ((int) $this->total < 1) {
			return '0';
		}

		$from = (($this->page - 1) * $this->pageSize) + 1;
		$to = min($this->total, $this->page * $this->pageSize);

		return $from.'–'.$to.' of '.$this->total;
	}

	/**
	 * @inheritDoc
	 */
	public function render()
	{
		return view('klementine-ui::pagination');
	}

	private function applyPaginator(Paginator $paginator): void
	{
		$paginator->withQueryString();

		$this->page ??= $paginator->currentPage();
		$this->pageSize ??= $paginator->perPage();
		$this->hrefTemplate ??= $this->hrefTemplateFromPaginator($paginator);

		if ($paginator instanceof LengthAwarePaginator) {
			$this->total ??= $paginator->total();

			return;
		}

		if ($this->total !== null) {
			return;
		}

		$seen = ($paginator->currentPage() - 1) * $paginator->perPage() + count($paginator->items());
		$this->total = $paginator->hasMorePages() ? $seen + 1 : $seen;
	}

	private function hrefTemplateFromPaginator(Paginator $paginator): string
	{
		$url = $paginator->url(1);
		$pageName = method_exists($paginator, 'getPageName')
			? $paginator->getPageName()
			: 'page';
		$quoted = preg_quote($pageName, '/');
		$replaced = preg_replace('/([?&]'.$quoted.')=1(?=&|#|$)/', '$1={page}', $url, 1);

		return is_string($replaced) ? $replaced : $url;
	}
}
