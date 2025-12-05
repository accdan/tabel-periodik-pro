<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PeriodicController extends Controller
{
    public function index()
    {
        return view('periodic');
    }

    protected function loadCompounds()
    {
        $path = storage_path('app/data/compounds.json');
        if (!file_exists($path)) {
            return [];
        }
        return json_decode(file_get_contents($path), true);
    }

    protected function loadElements()
    {
        $path = storage_path('app/data/elements.json');
        if (!file_exists($path)) {
            return [];
        }
        return json_decode(file_get_contents($path), true);
    }

    public function elements()
    {
        return response()->json($this->loadElements());
    }

    public function compounds()
    {
        return response()->json($this->loadCompounds());
    }

    public function combine(Request $request)
    {
        $selected = $request->input('selected', []); // ['H' => 2, 'O' => 1]

        $compounds = $this->loadCompounds();

        $matches = [];
        foreach ($compounds as $c) {
            if (!isset($c['composition'])) continue;
            // composition is map symbol->count
            if ($c['composition'] == $selected) {
                $matches[] = $c;
            }
        }

        return response()->json(['matches' => $matches]);
    }

    public function search(Request $request)
    {
        $q = $request->query('q');
        $compounds = $this->loadCompounds();

        $results = [];
        if ($q) {
            $qLower = strtolower($q);
            foreach ($compounds as $c) {
                if (strpos(strtolower($c['name']), $qLower) !== false || strtolower($c['formula']) === $qLower) {
                    $results[] = $c;
                }
            }
        }

        return response()->json(['results' => $results]);
    }
}
