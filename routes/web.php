<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/periodic', [App\Http\Controllers\PeriodicController::class, 'index']);

Route::post('/api/combine', [App\Http\Controllers\PeriodicController::class, 'combine']);
Route::get('/api/search', [App\Http\Controllers\PeriodicController::class, 'search']);

// Serve data files for frontend
Route::get('/data/elements', [App\Http\Controllers\PeriodicController::class, 'elements']);
Route::get('/data/compounds', [App\Http\Controllers\PeriodicController::class, 'compounds']);
