import { NextRequest, NextResponse } from 'next/server';

// Disable all caching - always fetch fresh data
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
    try {
        const response = await fetch('http://localhost:8000/api/announcements', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            cache: 'no-store', // Disable fetch cache
        });

        if (!response.ok) {
            throw new Error(`Backend API error! status: ${response.status}`);
        }

        const data = await response.json();

        // Return with no-cache headers
        return NextResponse.json(data, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
                'Pragma': 'no-cache',
                'Expires': '0',
            },
        });
    } catch (error) {
        console.error('Error fetching announcements from backend:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to fetch announcements',
                error: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
