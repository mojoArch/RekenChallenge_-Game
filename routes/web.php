<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('start');
});

Route::get('/uitleg', function () {
    return view('uitleg');
});
Route::get('race', function() {
    return view('race');
});