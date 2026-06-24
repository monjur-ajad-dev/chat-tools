<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\WidgetController;
use App\Http\Controllers\API\AdminController;

Route::post('/login', [\App\Http\Controllers\API\AuthController::class, 'login']);
Route::get('/test', function () {
    return response()->json([
        'message' => 'Hello World',
    ]);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [\App\Http\Controllers\API\AuthController::class, 'me']);
    Route::post('/logout', [\App\Http\Controllers\API\AuthController::class, 'logout']);
});

// Widget Public API
Route::prefix('v1/widget')->middleware('widget.cors')->group(function () {
    Route::post('/init', [WidgetController::class, 'init']);
    Route::post('/visitor', [WidgetController::class, 'registerVisitor']);
    Route::post('/messages', [WidgetController::class, 'sendMessage']);
});

// Admin/Agent API
Route::prefix('v1/admin')->middleware(['auth:sanctum', 'scope.business'])->group(function () {
    Route::get('/conversations', [AdminController::class, 'getConversations']);
    Route::get('/conversations/{id}/messages', [AdminController::class, 'getMessages']);
    Route::post('/messages', [AdminController::class, 'sendMessage']);
    Route::get('/conversations/{id}/export/csv', [\App\Http\Controllers\API\ChatExportController::class, 'exportCsv']);
});
