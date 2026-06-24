<?php

use Illuminate\Support\Facades\Route;
use OmniChat\Http\Controllers\API\WidgetController;
use OmniChat\Http\Controllers\API\AdminController;

Route::prefix('omnichat-api/v1')
    ->middleware(['omnichat.cors'])
    ->group(function () {
    
    // Widget Public API
    Route::prefix('widget')->group(function () {
        Route::get('/ui', [WidgetController::class, 'ui']);
        Route::post('/init', [WidgetController::class, 'init']);
        Route::post('/visitor', [WidgetController::class, 'registerVisitor']);
        Route::post('/messages', [WidgetController::class, 'sendMessage']);
    });

    // Admin/Agent API
    Route::prefix('admin')->middleware(['web', 'auth:sanctum', 'omnichat.tenant'])->group(function () {
        Route::get('/conversations', [AdminController::class, 'getConversations']);
        Route::get('/conversations/{id}/messages', [AdminController::class, 'getMessages']);
        Route::post('/messages', [AdminController::class, 'sendMessage']);
    });

});
