<?php

namespace Codeart\Klementine\Http\Controllers;

use Codeart\Klementine\View\Components\Autocomplete\Entry;
use Codeart\Klementine\View\Components\Autocomplete\Response as AutocompleteResponse;
use Codeart\Klementine\View\Components\Forms\FormError;
use Codeart\Klementine\View\Components\Forms\FormResponse;
use Codeart\Klementine\View\Components\Forms\FormSuccess;
use Codeart\Klementine\View\Components\Tag\Response as TagResponse;
use Codeart\Klementine\View\Components\Tag\Tag;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class TestController
{
	public function index(): View
	{
		return view('klementine-ui::preview.index');
	}

	public function formTestError(): JsonResponse
	{
		$response = new FormResponse();
		$response->addError(new FormError('Name is required', 'name'));
		$response->addError(new FormError('Global message', 'none'));

		return response()->json($response);
	}

	public function dialogSuccess(): View
	{
		return view('klementine-ui::preview.dialog-success');
	}

	public function formTestSuccess(): JsonResponse
	{
		$response = new FormResponse();
		$response->setSuccess(new FormSuccess('Form submitted successfully'));

		return response()->json($response);
	}

	public function autocomplete(Request $request): JsonResponse
	{
		$id = $request->query('id');
		$query = strtolower((string) $request->query('query', ''));

		$items = [
			new Entry(1, 'Riga', ['meta' => 'Latvia']),
			new Entry(2, 'Vilnius', ['meta' => 'Lithuania']),
			new Entry(3, 'Tallinn', ['meta' => 'Estonia']),
			new Entry(4, 'Helsinki', ['meta' => 'Finland']),
		];

		if ($id !== null && $id !== '') {
			$items = array_values(array_filter(
				$items,
				static fn (Entry $item): bool => (string) $item->toArray()['data']['id'] === (string) $id,
			));
		} elseif ($query !== '') {
			$items = array_values(array_filter(
				$items,
				static fn (Entry $item): bool => str_contains(strtolower($item->toArray()['value']), $query),
			));
		}

		return response()->json((new AutocompleteResponse($items))->toArray());
	}

	public function tags(Request $request): JsonResponse
	{
		$keyword = strtolower((string) $request->query('keyword', ''));

		$items = [
			new Tag(1, 'Laravel'),
			new Tag(2, 'Bootstrap'),
			new Tag(3, 'Alpine'),
			new Tag(4, 'Vite'),
		];

		if ($keyword !== '') {
			$items = array_values(array_filter(
				$items,
				static fn (Tag $item): bool => str_contains(strtolower($item->toArray()['value']), $keyword),
			));
		}

		return response()->json((new TagResponse($items))->toArray());
	}
}
