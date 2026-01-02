'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Announcement } from '@/types/announcement';

export default function AdminAnnouncements() {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

                const response = await fetch('http://localhost:8000/api/admin/announcements', {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();

                if (result.success && result.data) {
                    // Map backend data to frontend format
                    const mappedData: Announcement[] = result.data.map((item: any) => ({
                        id: item.id.toString(),
                        title: item.title,
                        content: item.content,
                        excerpt: item.content.substring(0, 150) + '...', // Generate excerpt
                        category: item.category || 'Umum',
                        author: item.created_by || 'Admin',
                        publishedAt: item.published_at,
                        imageUrl: item.image_url || '/placeholder.jpg',
                        isPinned: item.is_pinned === 1 || item.is_pinned === true,
                        isArchived: item.status === 'archived',
                        tags: Array.isArray(item.tags) ? item.tags : [],
                        views: item.views || 0,
                    }));

                    setAnnouncements(mappedData);
                    console.log('✅ Admin announcements loaded:', mappedData.length);
                } else {
                    // If no data, set empty array
                    setAnnouncements([]);
                }
            } catch (error) {
                console.error('❌ Error fetching announcements:', error);
                alert('Gagal memuat data pengumuman. Silakan refresh halaman.');
                setAnnouncements([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnnouncements();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Apakah Anda yakin ingin menghapus pengumuman ini?')) return;

        try {
            const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

            const response = await fetch(`http://localhost:8000/api/admin/announcements/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to delete announcement');
            }

            // Remove from local state - will auto-refresh from API
            setAnnouncements(announcements.filter(a => a.id !== id));
            alert('✅ Pengumuman berhasil dihapus');
        } catch (error: any) {
            console.error('Error deleting announcement:', error);
            alert('❌ Gagal menghapus pengumuman: ' + (error.message || 'Unknown error'));
        }
    };

    const handleTogglePin = async (id: string) => {
        try {
            const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
            const announcement = announcements.find(a => a.id === id);

            if (!announcement) return;

            // Update is_pinned status
            const response = await fetch(`http://localhost:8000/api/admin/announcements/${id}`, {
                method: 'POST', // Laravel uses POST with _method override
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: announcement.title,
                    content: announcement.content,
                    status: announcement.isArchived ? 'archived' : 'published',
                    is_pinned: announcement.isPinned ? 0 : 1, // Toggle
                    category: announcement.category,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to update pin status');
            }

            // Update local state - will auto-refresh from API
            setAnnouncements(announcements.map(a =>
                a.id === id ? { ...a, isPinned: !a.isPinned } : a
            ));

            alert(`✅ Status pin diperbarui`);
        } catch (error: any) {
            console.error('Error toggling pin:', error);
            alert('❌ Gagal mengubah status pin: ' + (error.message || 'Unknown error'));
        }
    };

    const filteredAnnouncements = announcements.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Kelola Pengumuman</h1>
                    <p className="text-[var(--text-secondary)]">Atur dan kelola semua pengumuman</p>
                </div>
                <Link
                    href="/admin/announcements/create"
                    className="flex items-center gap-2 btn-primary"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Buat Baru
                </Link>
            </div>

            {/* Search */}
            <div className="mb-6">
                <div className="relative max-w-md">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari pengumuman..."
                        className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[var(--border-light)] focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-[var(--surface)] rounded-2xl border border-[var(--border-light)] overflow-hidden">
                {isLoading ? (
                    <div className="p-12 text-center">
                        <div className="inline-block w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" />
                        <p className="text-[var(--text-secondary)]">Memuat data...</p>
                    </div>
                ) : filteredAnnouncements.length === 0 ? (
                    <div className="p-12 text-center">
                        <svg className="w-16 h-16 mx-auto text-[var(--text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Belum ada pengumuman</h3>
                        <p className="text-[var(--text-secondary)] mb-4">Mulai dengan membuat pengumuman pertama Anda</p>
                        <Link href="/admin/announcements/create" className="btn-primary inline-flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Buat Pengumuman
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-[var(--border-light)]">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Judul
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Kategori
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Views
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Tanggal
                                    </th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-light)]">
                                {filteredAnnouncements.map((announcement) => (
                                    <tr key={announcement.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {announcement.isPinned && (
                                                    <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
                                                    </svg>
                                                )}
                                                <div className="min-w-0 flex-1">
                                                    <p className="font-medium text-[var(--text-primary)] truncate">{announcement.title}</p>
                                                    <p className="text-sm text-[var(--text-secondary)] truncate">{announcement.excerpt}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                                                {announcement.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleTogglePin(announcement.id)}
                                                className={`text-sm font-medium ${announcement.isPinned ? 'text-yellow-600' : 'text-gray-400'} hover:text-yellow-500 transition-colors`}
                                            >
                                                {announcement.isPinned ? 'Dipasang' : 'Normal'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[var(--text-secondary)]">
                                            {announcement.views.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[var(--text-secondary)]">
                                            {formatDate(announcement.publishedAt)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/announcement/${announcement.id}`}
                                                    target="_blank"
                                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-[var(--text-secondary)] hover:text-[var(--primary)]"
                                                    title="Lihat"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </Link>
                                                <Link
                                                    href={`/admin/announcements/edit/${announcement.id}`}
                                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-[var(--text-secondary)] hover:text-[var(--primary)]"
                                                    title="Edit"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(announcement.id)}
                                                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-[var(--text-secondary)] hover:text-red-600"
                                                    title="Hapus"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Summary */}
            {filteredAnnouncements.length > 0 && (
                <div className="mt-4 text-sm text-[var(--text-secondary)]">
                    Menampilkan {filteredAnnouncements.length} dari {announcements.length} pengumuman
                </div>
            )}
        </div>
    );
}
