'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DashboardStats {
    totalAnnouncements: number;
    publishedAnnouncements: number;
    pinnedAnnouncements: number;
    archivedAnnouncements: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        totalAnnouncements: 0,
        publishedAnnouncements: 0,
        pinnedAnnouncements: 0,
        archivedAnnouncements: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

                const response = await fetch('http://localhost:8000/api/admin/announcements', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json',
                    },
                    cache: 'no-store',
                });

                const result = await response.json();

                if (result.success && result.data) {
                    // Calculate stats correctly from announcements
                    const total = result.data.length;
                    const published = result.data.filter((a: any) => a.status === 'published').length;
                    const archived = result.data.filter((a: any) => a.status === 'archived').length;
                    const pinned = result.data.filter((a: any) => (a.is_pinned === 1 || a.is_pinned === true)).length;

                    console.log('📊 Dashboard Stats:', { total, published, archived, pinned });

                    setStats({
                        totalAnnouncements: total,
                        publishedAnnouncements: published,
                        pinnedAnnouncements: pinned,
                        archivedAnnouncements: archived,
                    });
                }
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();

        // Auto-refresh stats every 5 seconds
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    const statCards = [
        {
            title: 'Total Pengumuman',
            value: isLoading ? '...' : stats.totalAnnouncements,
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            color: 'from-blue-500 to-blue-600',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
            textColor: 'text-blue-600 dark:text-blue-400',
        },
        {
            title: 'Published',
            value: isLoading ? '...' : stats.publishedAnnouncements,
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'from-green-500 to-emerald-600',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
            textColor: 'text-green-600 dark:text-green-400',
        },
        {
            title: 'Dipasang (Pinned)',
            value: isLoading ? '...' : stats.pinnedAnnouncements,
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
                </svg>
            ),
            color: 'from-yellow-500 to-orange-500',
            bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
            textColor: 'text-yellow-600 dark:text-yellow-400',
        },
        {
            title: 'Archived',
            value: isLoading ? '...' : stats.archivedAnnouncements,
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
            ),
            color: 'from-purple-500 to-pink-600',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20',
            textColor: 'text-purple-600 dark:text-purple-400',
        },
    ];

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8 animate-fade-in">
                <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Dashboard</h1>
                <p className="text-[var(--text-secondary)]">Selamat datang di admin panel pengumuman digital</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <div
                        key={stat.title}
                        className="bg-white dark:bg-[var(--surface)] rounded-2xl p-6 border border-[var(--border-light)] card-hover animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                                <div className={stat.textColor}>{stat.icon}</div>
                            </div>
                        </div>
                        <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">{stat.title}</h3>
                        <p className="text-3xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Create New */}
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white animate-fade-in">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Buat Pengumuman Baru</h3>
                            <p className="text-sm opacity-90">Publikasikan informasi terbaru</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/announcements/create"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                    >
                        Buat Sekarang
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>

                {/* Manage */}
                <div className="bg-white dark:bg-[var(--surface)] border-2 border-[var(--border-light)] rounded-2xl p-8 animate-fade-in">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)]">Kelola Pengumuman</h3>
                            <p className="text-sm text-[var(--text-secondary)]">Edit, hapus, atau pin pengumuman</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/announcements"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all"
                    >
                        Lihat Semua
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-[var(--surface)] rounded-2xl border border-[var(--border-light)] p-6 animate-fade-in">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6">Aktivitas Terbaru</h3>
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                                A
                            </div>
                            <div className="flex-1">
                                <p className="font-medium text-[var(--text-primary)]">Pengumuman baru dipublikasikan</p>
                                <p className="text-sm text-[var(--text-secondary)]">2 jam yang lalu</p>
                            </div>
                            <svg className="w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
