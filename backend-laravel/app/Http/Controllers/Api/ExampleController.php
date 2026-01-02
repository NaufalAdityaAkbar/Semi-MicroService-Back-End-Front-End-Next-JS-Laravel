<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;

/**
 * Example API Controller
 * 
 * This is a sample controller demonstrating API structure
 * You can delete this file and create your own controllers
 */
class ExampleController extends ApiController
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        $data = [
            ['id' => 1, 'name' => 'Item 1'],
            ['id' => 2, 'name' => 'Item 2'],
            ['id' => 3, 'name' => 'Item 3'],
        ];

        return $this->successResponse($data, 'Data retrieved successfully');
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        // Validate request
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        // In a real application, you would save to database here
        $data = [
            'id' => rand(1, 100),
            'name' => $validated['name'],
        ];

        return $this->successResponse($data, 'Item created successfully', 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($id)
    {
        // In a real application, you would fetch from database
        $data = [
            'id' => $id,
            'name' => 'Item ' . $id,
        ];

        return $this->successResponse($data, 'Item retrieved successfully');
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, $id)
    {
        // Validate request
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        // In a real application, you would update in database
        $data = [
            'id' => $id,
            'name' => $validated['name'],
        ];

        return $this->successResponse($data, 'Item updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        // In a real application, you would delete from database
        return $this->successResponse(null, 'Item deleted successfully');
    }
}
