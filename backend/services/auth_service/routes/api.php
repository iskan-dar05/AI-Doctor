<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::prefix('auth')->group(function () {
    Route::post('/sync-user', [AuthController::class, 'syncUser']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/profile', [AuthController::class, 'profile']);
    Route::delete('/account', [AuthController::class, 'account']);
});