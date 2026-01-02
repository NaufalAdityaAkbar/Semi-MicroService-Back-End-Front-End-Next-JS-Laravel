<?php

namespace App\Http\Controllers\Api;

use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Cache;

/**
 * Announcement Controller
 * 
 * Handles CRUD operations for announcements
 */
class AnnouncementController extends ApiController
{
    /**
     * Get all announcements (Public - for landing page)
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        // Cache for 5 minutes
        $announcements = Cache::remember('announcements.public', 300, function () {
            return Announcement::published()
                ->select(['id', 'title', 'content', 'category', 'image_url', 'published_at', 'created_by'])
                ->with('creator:id,name')
                ->latest('published_at')
                ->limit(50) // Limit to 50 announcements for faster load
                ->get()
                ->map(function ($announcement) {
                    return [
                        'id' => $announcement->id,
                        'title' => $announcement->title,
                        'content' => $announcement->content,
                        'category' => $announcement->category,
                        'image_url' => $announcement->image_url,
                        'published_at' => $announcement->published_at->format('d F Y H:i'),
                        'created_by' => $announcement->creator->name,
                    ];
                });
        });

        return $this->successResponse($announcements, 'Pengumuman berhasil diambil');
    }

    /**
     * Get all announcements for admin (includes drafts)
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function adminIndex()
    {
        // Cache for 2 minutes for admin (shorter because of frequent updates)
        $announcements = Cache::remember('announcements.admin', 120, function () {
            return Announcement::select(['id', 'title', 'content', 'category', 'image_url', 'status', 'published_at', 'created_by', 'created_at'])
                ->with('creator:id,name')
                ->latest()
                ->get()
                ->map(function ($announcement) {
                    return [
                        'id' => $announcement->id,
                        'title' => $announcement->title,
                        'content' => substr($announcement->content, 0, 150) . '...',
                        'category' => $announcement->category,
                        'image_url' => $announcement->image_url,
                        'status' => $announcement->status,
                        'published_at' => $announcement->published_at?->format('d F Y H:i'),
                        'created_by' => $announcement->creator->name,
                        'created_at' => $announcement->created_at->format('d F Y H:i'),
                    ];
                });
        });

        return $this->successResponse($announcements, 'Semua pengumuman berhasil diambil');
    }

    /**
     * Get single announcement (Public)
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($id)
    {
        // Cache individual announcement for 10 minutes
        $announcement = Cache::remember("announcement.{$id}", 600, function () use ($id) {
            return Announcement::published()
                ->select(['id', 'title', 'content', 'category', 'image_url', 'published_at', 'created_by'])
                ->with('creator:id,name')
                ->find($id);
        });

        if (!$announcement) {
            return $this->errorResponse('Pengumuman tidak ditemukan', 404);
        }

        return $this->successResponse([
            'id' => $announcement->id,
            'title' => $announcement->title,
            'content' => $announcement->content,
            'category' => $announcement->category,
            'image_url' => $announcement->image_url,
            'published_at' => $announcement->published_at->format('d F Y H:i'),
            'created_by' => $announcement->creator->name,
        ], 'Detail pengumuman berhasil diambil');
    }

    /**
     * Get single announcement for admin (includes any status)
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function adminShow($id)
    {
        $announcement = Announcement::with('creator:id,name')->find($id);

        if (!$announcement) {
            return $this->errorResponse('Pengumuman tidak ditemukan', 404);
        }

        return $this->successResponse([
            'id' => $announcement->id,
            'title' => $announcement->title,
            'content' => $announcement->content,
            'category' => $announcement->category,
            'image_url' => $announcement->image_url,
            'image_path' => $announcement->image_path,
            'status' => $announcement->status,
            'published_at' => $announcement->published_at,
            'created_by' => $announcement->creator->name,
            'created_at' => $announcement->created_at,
            'updated_at' => $announcement->updated_at,
        ], 'Detail pengumuman berhasil diambil');
    }

    /**
     * Create new announcement
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|in:Penting,Akademik,Event,Umum',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'status' => 'required|in:draft,published',
        ]);

        $imageUrl = null;
        $imagePath = null;

        // Handle image upload
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . str_replace(' ', '_', $file->getClientOriginalName());
            $imagePath = $file->storeAs('announcements', $filename, 'assets');
            $imageUrl = Storage::disk('assets')->url($imagePath);
        }

        $announcement = Announcement::create([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'category' => $validated['category'],
            'image_url' => $imageUrl,
            'image_path' => $imagePath,
            'status' => $validated['status'],
            'created_by' => $request->user()->id,
            'published_at' => $validated['status'] === 'published' ? now() : null,
        ]);

        // Clear cache after creating
        Cache::forget('announcements.public');
        Cache::forget('announcements.admin');

        return $this->successResponse([
            'id' => $announcement->id,
            'title' => $announcement->title,
            'content' => $announcement->content,
            'category' => $announcement->category,
            'image_url' => $announcement->image_url,
            'status' => $announcement->status,
            'published_at' => $announcement->published_at,
        ], 'Pengumuman berhasil dibuat', 201);
    }

    /**
     * Update announcement
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, $id)
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return $this->errorResponse('Pengumuman tidak ditemukan', 404);
        }

        $validated = $request->validate([
            'title' => 'string|max:255',
            'content' => 'string',
            'category' => 'string|in:Penting,Akademik,Event,Umum',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'status' => 'in:draft,published,archived',
            'remove_image' => 'boolean',
        ]);

        // Handle image removal
        if ($request->input('remove_image') && $announcement->image_path) {
            Storage::disk('assets')->delete($announcement->image_path);
            $announcement->image_url = null;
            $announcement->image_path = null;
        }

        // Handle new image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($announcement->image_path) {
                Storage::disk('assets')->delete($announcement->image_path);
            }

            $file = $request->file('image');
            $filename = time() . '_' . str_replace(' ', '_', $file->getClientOriginalName());
            $imagePath = $file->storeAs('announcements', $filename, 'assets');
            $imageUrl = Storage::disk('assets')->url($imagePath);

            $announcement->image_url = $imageUrl;
            $announcement->image_path = $imagePath;
        }

        // Update fields
        if (isset($validated['title'])) {
            $announcement->title = $validated['title'];
        }

        if (isset($validated['content'])) {
            $announcement->content = $validated['content'];
        }

        if (isset($validated['category'])) {
            $announcement->category = $validated['category'];
        }

        if (isset($validated['status'])) {
            $announcement->status = $validated['status'];
            
            // Set published_at when publishing
            if ($validated['status'] === 'published' && !$announcement->published_at) {
                $announcement->published_at = now();
            }
        }

        $announcement->save();

        // Clear cache after updating
        Cache::forget('announcements.public');
        Cache::forget('announcements.admin');
        Cache::forget("announcement.{$id}");

        return $this->successResponse([
            'id' => $announcement->id,
            'title' => $announcement->title,
            'content' => $announcement->content,
            'category' => $announcement->category,
            'image_url' => $announcement->image_url,
            'status' => $announcement->status,
            'published_at' => $announcement->published_at,
        ], 'Pengumuman berhasil diupdate');
    }

    /**
     * Delete announcement
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        $announcement = Announcement::find($id);

        if (!$announcement) {
            return $this->errorResponse('Pengumuman tidak ditemukan', 404);
        }

        // Delete image from asset container
        if ($announcement->image_path) {
            Storage::disk('assets')->delete($announcement->image_path);
        }

        $announcement->delete();

        // Clear cache after deleting
        Cache::forget('announcements.public');
        Cache::forget('announcements.admin');
        Cache::forget("announcement.{$id}");

        return $this->successResponse(null, 'Pengumuman berhasil dihapus');
    }
}
