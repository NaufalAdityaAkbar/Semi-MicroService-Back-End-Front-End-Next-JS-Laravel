// API Configuration from environment variables
export const API_CONFIG = {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
    assetURL: process.env.NEXT_PUBLIC_ASSET_URL || 'http://localhost:9000/assets', // MinIO asset server
    refreshInterval: parseInt(process.env.NEXT_PUBLIC_REFRESH_INTERVAL || '30000'),
    slideshowInterval: parseInt(process.env.NEXT_PUBLIC_SLIDESHOW_INTERVAL || '5000'),
};

// Backend API Response Types (matching Laravel backend)
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface BackendAnnouncement {
    id: number;
    title: string;
    content: string;
    image_url: string | null;
    status: 'draft' | 'published' | 'archived';
    published_at: string;
    created_by: string;
    created_at?: string;
    updated_at?: string;
}

export interface BackendUser {
    id: number;
    name: string;
    email: string;
}

export interface LoginResponse {
    user: BackendUser;
    token: string;
    token_type: string;
}

// Helper function to get full asset URL
export const getAssetURL = (path?: string): string => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `${API_CONFIG.assetURL}/${path}`;
};

// Helper function for API calls with auth
export const apiClient = {
    get: async (endpoint: string, requireAuth = false) => {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (requireAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method: 'GET',
            headers,
        });

        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        return response.json();
    },

    post: async (endpoint: string, data: any, requireAuth = true) => {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (requireAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        });

        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        return response.json();
    },

    put: async (endpoint: string, data: any, requireAuth = true) => {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (requireAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(data),
        });

        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        return response.json();
    },

    delete: async (endpoint: string, requireAuth = true) => {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (requireAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method: 'DELETE',
            headers,
        });

        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        return response.json();
    },

    // Special for file upload
    uploadFile: async (endpoint: string, formData: FormData, requireAuth = true) => {
        const headers: HeadersInit = {};

        if (requireAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, {
            method: 'POST',
            headers,
            body: formData,
        });

        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        return response.json();
    },
};
