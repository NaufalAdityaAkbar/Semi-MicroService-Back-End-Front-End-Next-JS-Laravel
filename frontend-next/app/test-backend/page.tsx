'use client';

import { useState } from 'react';

export default function TestBackendPage() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const testConnection = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8000/api/announcements');
            const data = await response.json();
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const testLogin = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8000/api/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    email: 'admin@pengumuman.com',
                    password: 'admin123',
                }),
            });

            const data = await response.json();
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Backend Connection Test</h1>

                <div className="grid gap-4 mb-8">
                    <button
                        onClick={testConnection}
                        disabled={loading}
                        className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
                    >
                        {loading ? 'Testing...' : 'Test GET /announcements'}
                    </button>

                    <button
                        onClick={testLogin}
                        disabled={loading}
                        className="p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                    >
                        {loading ? 'Testing...' : 'Test POST /admin/login'}
                    </button>
                </div>

                {error && (
                    <div className="p-4 bg-red-100 border border-red-400 rounded-lg mb-4">
                        <h3 className="font-bold text-red-800">Error:</h3>
                        <pre className="text-red-700 text-sm mt-2">{error}</pre>
                    </div>
                )}

                {result && (
                    <div className="p-4 bg-green-100 border border-green-400 rounded-lg">
                        <h3 className="font-bold text-green-800 mb-2">Response:</h3>
                        <pre className="text-sm bg-white p-4 rounded overflow-auto max-h-96">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                    </div>
                )}

                <div className="mt-8 p-4 bg-yellow-100 border border-yellow-400 rounded-lg">
                    <h3 className="font-bold text-yellow-800 mb-2">⚠️ Requirements:</h3>
                    <ul className="list-disc list-inside text-yellow-700 text-sm space-y-1">
                        <li>Backend Laravel must be running on <code>http://localhost:8000</code></li>
                        <li>Docker containers must be up: <code>docker-compose up -d</code></li>
                        <li>CORS must be enabled on backend</li>
                        <li>Check Network tab in browser DevTools for details</li>
                    </ul>
                </div>

                <div className="mt-4 p-4 bg-blue-100 border border-blue-400 rounded-lg">
                    <h3 className="font-bold text-blue-800 mb-2">ℹ️ Test Credentials:</h3>
                    <div className="text-blue-700 text-sm space-y-1">
                        <p><strong>Email:</strong> admin@pengumuman.com</p>
                        <p><strong>Password:</strong> admin123</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
