<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Asset Controller
 * 
 * Handles file upload and management for the Asset Container
 */
class AssetController extends ApiController
{
    /**
     * Get list of assets
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        $files = Storage::disk('assets')->allFiles();
        
        $assets = collect($files)->map(function ($file) {
            return [
                'name' => basename($file),
                'path' => $file,
                'url' => $this->getAssetUrl($file),
                'size' => Storage::disk('assets')->size($file),
                'type' => $this->getFileType($file),
                'last_modified' => Storage::disk('assets')->lastModified($file),
            ];
        });

        return $this->successResponse($assets, 'Assets retrieved successfully');
    }

    /**
     * Upload a new asset
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:10240', // Max 10MB
            'folder' => 'nullable|string',
        ]);

        $file = $request->file('file');
        $folder = $request->input('folder', 'uploads');
        
        // Generate unique filename
        $filename = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $extension = $file->getClientOriginalExtension();
        $fullFilename = $filename . '.' . $extension;
        
        // Store file in assets disk
        $path = $file->storeAs($folder, $fullFilename, 'assets');

        $asset = [
            'name' => $fullFilename,
            'path' => $path,
            'url' => $this->getAssetUrl($path),
            'size' => Storage::disk('assets')->size($path),
            'type' => $this->getFileType($path),
        ];

        return $this->successResponse($asset, 'Asset uploaded successfully', 201);
    }

    /**
     * Upload image specific
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120', // Max 5MB
            'folder' => 'nullable|string',
        ]);

        $file = $request->file('image');
        $folder = $request->input('folder', 'images');
        
        $filename = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $extension = $file->getClientOriginalExtension();
        $fullFilename = $filename . '.' . $extension;
        
        $path = $file->storeAs($folder, $fullFilename, 'assets');

        $asset = [
            'name' => $fullFilename,
            'path' => $path,
            'url' => $this->getAssetUrl($path),
            'size' => Storage::disk('assets')->size($path),
            'type' => 'image',
        ];

        return $this->successResponse($asset, 'Image uploaded successfully', 201);
    }

    /**
     * Delete an asset
     *
     * @param  string  $path
     * @return \Illuminate\Http\JsonResponse
     */
    public function delete($path)
    {
        if (!Storage::disk('assets')->exists($path)) {
            return $this->errorResponse('Asset not found', 404);
        }

        Storage::disk('assets')->delete($path);
        
        return $this->successResponse(null, 'Asset deleted successfully');
    }

    /**
     * Get asset URL
     *
     * @param  string  $path
     * @return string
     */
    private function getAssetUrl($path)
    {
        $assetServerUrl = env('ASSET_SERVER_URL', 'http://localhost:9000');
        return $assetServerUrl . '/assets/' . $path;
    }

    /**
     * Get file type from extension
     *
     * @param  string  $path
     * @return string
     */
    private function getFileType($path)
    {
        $extension = pathinfo($path, PATHINFO_EXTENSION);
        
        $imageExts = ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'ico'];
        $textExts = ['txt', 'json', 'xml', 'csv'];
        $docExts = ['pdf', 'doc', 'docx'];
        
        if (in_array(strtolower($extension), $imageExts)) {
            return 'image';
        } elseif (in_array(strtolower($extension), $textExts)) {
            return 'text';
        } elseif (in_array(strtolower($extension), $docExts)) {
            return 'document';
        }
        
        return 'other';
    }
}
