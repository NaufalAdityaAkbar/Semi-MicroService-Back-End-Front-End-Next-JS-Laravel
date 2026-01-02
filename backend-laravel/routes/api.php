<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| API routes for Pengumuman Digital System
| - Public routes: announcements for landing page
| - Admin routes: login, CRUD announcements
|
*/

// ========================================
// PUBLIC ROUTES (No Authentication)
// ========================================

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'OK',
        'message' => 'API is running',
        'timestamp' => now()->toISOString(),
    ]);
});

// Public Announcements (for landing page)
Route::prefix('announcements')->group(function () {
    Route::get('/', [App\Http\Controllers\Api\AnnouncementController::class, 'index']);
    Route::get('/{id}', [App\Http\Controllers\Api\AnnouncementController::class, 'show']);
});

// ========================================
// ADMIN AUTH ROUTES
// ========================================

Route::prefix('admin')->group(function () {
    // Login (Admin only - no public registration)
    Route::post('/login', [App\Http\Controllers\Api\AuthController::class, 'login']);
});

// ========================================
// PROTECTED ADMIN ROUTES
// ========================================

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    // Auth
    Route::post('/logout', [App\Http\Controllers\Api\AuthController::class, 'logout']);
    Route::get('/me', [App\Http\Controllers\Api\AuthController::class, 'me']);
    
    // Announcements CRUD
    Route::prefix('announcements')->group(function () {
        Route::get('/', [App\Http\Controllers\Api\AnnouncementController::class, 'adminIndex']);
        Route::get('/{id}', [App\Http\Controllers\Api\AnnouncementController::class, 'adminShow']);
        Route::post('/', [App\Http\Controllers\Api\AnnouncementController::class, 'store']);
        Route::post('/{id}', [App\Http\Controllers\Api\AnnouncementController::class, 'update']); // POST for form-data with image
        Route::delete('/{id}', [App\Http\Controllers\Api\AnnouncementController::class, 'destroy']);
    });
    
    // Asset Management (Admin only)
    Route::prefix('assets')->group(function () {
        Route::get('/', [App\Http\Controllers\Api\AssetController::class, 'index']);
        Route::post('/upload', [App\Http\Controllers\Api\AssetController::class, 'upload']);
        Route::post('/upload-image', [App\Http\Controllers\Api\AssetController::class, 'uploadImage']);
        Route::delete('/{path}', [App\Http\Controllers\Api\AssetController::class, 'delete'])->where('path', '.*');
    });
});

