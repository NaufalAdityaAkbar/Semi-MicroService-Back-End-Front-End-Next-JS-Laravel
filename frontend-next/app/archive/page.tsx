'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import AnnouncementCard from '@/components/AnnouncementCard';
import { Announcement } from '@/types/announcement';

export default function ArchivePage() {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState<string>('all');

    useEffect(() => {
        const fetchArchivedAnnouncements = async () => {
            try {
                const response = await fetch('/api/announcements', {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();

                if (result.success && result.data) {
                    // Map backend data and get all announcements (including archived if needed)
                    const mappedData: Announcement[] = result.data.map((item: any) => ({
                        id: item.id.toString(),
                        title: item.title,
                        content: item.content,
                        excerpt: item.content.substring(0, 150) + '...',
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
                }
            } catch (error) {
                console.error('❌ Error fetching archived announcements:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchArchivedAnnouncements();
    }, []);

    // Get unique years from announcements
    const years = Array.from(
        new Set(
            announcements.map(a => new Date(a.publishedAt).getFullYear().toString())
        )
    ).sort((a, b) => parseInt(b) - parseInt(a));

    // Filter by year
    const filteredAnnouncements = selectedYear === 'all'
        ? announcements
        : announcements.filter(a =>
            new Date(a.publishedAt).getFullYear().toString() === selectedYear
        );

    // Group by month and year
    const groupedByMonth = filteredAnnouncements.reduce((groups, announcement) => {
        const date = new Date(announcement.publishedAt);
        const monthYear = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

        if (!groups[monthYear]) {
            groups[monthYear] = [];
        }
        groups[monthYear].push(announcement);
        return groups;
    }, {} as Record<string, Announcement[]>);

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white py-16">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in">
                        <div className="inline-block p-3 bg-white/20 rounded-2xl mb-4">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                            </svg>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Arsip Pengumuman
                        </h1>
                        <p className="text-xl opacity-90">
                            Riwayat pengumuman yang telah dipublikasikan
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                {/* Filter by Year */}
                <div className="mb-8 animate-fade-in">
                    <div className="flex items-center gap-3 mb-4">
                        <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Filter Tahun</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setSelectedYear('all')}
                            className={`px-4 py-2 rounded-xl font-medium transition-all ${selectedYear === 'all'
                                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                                    : 'bg-white dark:bg-[var(--surface)] border border-[var(--border-light)] text-[var(--text-secondary)] hover:border-[var(--primary)]'
                                }`}
                        >
                            Semua Tahun
                        </button>
                        {years.map(year => (
                            <button
                                key={year}
                                onClick={() => setSelectedYear(year)}
                                className={`px-4 py-2 rounded-xl font-medium transition-all ${selectedYear === year
                                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                                        : 'bg-white dark:bg-[var(--surface)] border border-[var(--border-light)] text-[var(--text-secondary)] hover:border-[var(--primary)]'
                                    }`}
                            >
                                {year}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 animate-fade-in">
                    <div className="bg-white dark:bg-[var(--surface)] rounded-xl p-6 border border-[var(--border-light)]">
                        <div className="text-3xl font-bold gradient-text">{filteredAnnouncements.length}</div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">Total Pengumuman</div>
                    </div>
                    <div className="bg-white dark:bg-[var(--surface)] rounded-xl p-6 border border-[var(--border-light)]">
                        <div className="text-3xl font-bold text-indigo-500">{Object.keys(groupedByMonth).length}</div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">Bulan Aktif</div>
                    </div>
                    <div className="bg-white dark:bg-[var(--surface)] rounded-xl p-6 border border-[var(--border-light)] col-span-2 md:col-span-1">
                        <div className="text-3xl font-bold text-purple-500">{years.length}</div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">Tahun Terdaftar</div>
                    </div>
                </div>

                {/* Announcements grouped by month */}
                {isLoading ? (
                    <div className="text-center py-16">
                        <div className="inline-block w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" />
                        <p className="text-[var(--text-secondary)]">Memuat arsip...</p>
                    </div>
                ) : Object.keys(groupedByMonth).length === 0 ? (
                    <div className="text-center py-16 animate-fade-in">
                        <svg className="w-24 h-24 mx-auto text-[var(--text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                        </svg>
                        <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                            Tidak Ada Arsip
                        </h3>
                        <p className="text-[var(--text-secondary)]">
                            Belum ada pengumuman yang diarsipkan.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {Object.entries(groupedByMonth).map(([monthYear, items], index) => (
                            <section key={monthYear} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                {/* Month Header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-light)] to-transparent" />
                                    <h2 className="text-2xl font-bold text-[var(--text-primary)] px-4">
                                        {monthYear}
                                    </h2>
                                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-light)] to-transparent" />
                                </div>

                                {/* Announcement Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {items.map((announcement, idx) => (
                                        <div key={announcement.id} style={{ animationDelay: `${idx * 50}ms` }} className="animate-fade-in">
                                            <AnnouncementCard announcement={announcement} />
                                        </div>
                                    ))}
                                </div>

                                {/* Count */}
                                <div className="mt-4 text-sm text-[var(--text-secondary)] text-center">
                                    {items.length} pengumuman
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
