'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { Announcement } from '@/types/announcement';

// Mock data - replace with API call
const mockAnnouncement: Announcement = {
    id: '1',
    title: 'Pengumuman Libur Semester Genap 2024',
    content: `
    <h2>Informasi Penting Libur Semester</h2>
    <p>Kepada seluruh mahasiswa,</p>
    <p>Dengan hormat kami sampaikan bahwa libur semester genap tahun akademik 2024 akan dilaksanakan dengan ketentuan sebagai berikut:</p>
    
    <h3>Jadwal Libur</h3>
    <ul>
      <li>Mulai: Senin, 25 Desember 2024</li>
      <li>Selesai: Jumat, 5 Januari 2025</li>
      <li>Masuk kembali: Senin, 8 Januari 2025</li>
    </ul>

    <h3>Catatan Penting</h3>
    <ol>
      <li>Seluruh kegiatan akademik ditiadakan selama periode libur</li>
      <li>Perpustakaan tutup pada tanggal 26-31 Desember 2024</li>
      <li>Layanan administrasi tersedia mulai 2 Januari 2025</li>
      <li>Mahasiswa yang memiliki tugas akhir dapat konsultasi online</li>
    </ol>

    <p>Demikian pengumuman ini disampaikan. Selamat berlibur!</p>
    
    <p><strong>Salam,<br/>Bagian Akademik</strong></p>
  `,
    excerpt: 'Informasi penting mengenai jadwal libur semester genap tahun akademik 2024.',
    category: 'Penting',
    author: 'Admin Akademik',
    publishedAt: '2024-12-15T10:00:00Z',
    imageUrl: '/placeholder.jpg',
    isPinned: true,
    isArchived: false,
    tags: ['libur', 'akademik', 'semester'],
    views: 1234,
};

export default function AnnouncementDetail() {
    const params = useParams();
    const router = useRouter();
    const [announcement, setAnnouncement] = useState<Announcement | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnnouncement = async () => {
            setIsLoading(true);
            try {
                const response = await fetch(`http://localhost:8000/api/announcements/${params.id}`);
                const result = await response.json();

                if (result.success && result.data) {
                    // Map backend data to frontend format
                    const data: Announcement = {
                        id: result.data.id.toString(),
                        title: result.data.title,
                        content: result.data.content,
                        excerpt: result.data.content.substring(0, 150) + '...',
                        category: 'Umum',
                        author: result.data.created_by || 'Admin',
                        publishedAt: result.data.published_at,
                        imageUrl: result.data.image_url || '/placeholder.jpg',
                        isPinned: false,
                        isArchived: result.data.status === 'archived',
                        tags: [],
                        views: 0,
                    };
                    setAnnouncement(data);
                } else {
                    setAnnouncement(null);
                }
            } catch (error) {
                console.error('Error fetching announcement:', error);
                setAnnouncement(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnnouncement();
    }, [params.id]);

    const [isBookmarked, setIsBookmarked] = useState(false);

    // Check bookmark status on mount
    useEffect(() => {
        if (typeof window !== 'undefined' && announcement) {
            const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
            setIsBookmarked(bookmarks.includes(announcement.id));
        }
    }, [announcement]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: announcement?.title,
                text: announcement?.excerpt,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('✅ Link berhasil disalin ke clipboard!');
        }
    };

    const handleBookmark = () => {
        if (!announcement) return;

        const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');

        if (isBookmarked) {
            // Remove bookmark
            const newBookmarks = bookmarks.filter((id: string) => id !== announcement.id);
            localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
            setIsBookmarked(false);
            alert('❌ Bookmark dihapus');
        } else {
            // Add bookmark
            bookmarks.push(announcement.id);
            localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
            setIsBookmarked(true);
            alert('✅ Ditambahkan ke bookmark!');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[var(--background)]">
                <Header />
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto">
                        {/* Skeleton Loading */}
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4" />
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-8" />
                            <div className="space-y-3">
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!announcement) {
        return (
            <div className="min-h-screen bg-[var(--background)]">
                <Header />
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto text-center">
                        <svg className="w-24 h-24 mx-auto text-[var(--text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                            Pengumuman Tidak Ditemukan
                        </h2>
                        <p className="text-[var(--text-secondary)] mb-6">
                            Maaf, pengumuman yang Anda cari tidak ditemukan.
                        </p>
                        <button
                            onClick={() => router.push('/')}
                            className="btn-primary"
                        >
                            Kembali ke Beranda
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Breadcrumb */}
            <div className="bg-white dark:bg-[var(--surface)] border-b border-[var(--border-light)]">
                <div className="container mx-auto px-4 py-4">
                    <nav className="flex items-center gap-2 text-sm">
                        <a href="/" className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                            Beranda
                        </a>
                        <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-[var(--text-primary)] font-medium">Detail Pengumuman</span>
                    </nav>
                </div>
            </div>

            <main className="container mx-auto px-4 py-12">
                <article className="max-w-4xl mx-auto">
                    {/* Header */}
                    <header className="mb-8 animate-fade-in">
                        {/* Category Badge */}
                        <div className="mb-4">
                            <span className="inline-block px-4 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                                {announcement.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
                            {announcement.title}
                        </h1>

                        {/* Meta Information */}
                        <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] pb-6 border-b border-[var(--border-light)]">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span className="font-medium">{announcement.author}</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <time>{formatDate(announcement.publishedAt)}</time>
                            </div>

                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                <span>{announcement.views.toLocaleString()} views</span>
                            </div>
                        </div>
                    </header>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mb-8 animate-fade-in">
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[var(--surface)] border border-[var(--border-light)] text-[var(--text-primary)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            Share
                        </button>

                        <button
                            onClick={handleBookmark}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all ${isBookmarked
                                ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 text-yellow-700 dark:text-yellow-400'
                                : 'bg-white dark:bg-[var(--surface)] border-[var(--border-light)] text-[var(--text-primary)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
                                }`}
                        >
                            <svg className="w-5 h-5" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                            {isBookmarked ? 'Tersimpan' : 'Bookmark'}
                        </button>

                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[var(--surface)] border border-[var(--border-light)] text-[var(--text-primary)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                            Print
                        </button>
                    </div>

                    {/* Content */}
                    <div
                        className="prose prose-lg dark:prose-invert max-w-none animate-fade-in
              prose-headings:text-[var(--text-primary)]
              prose-p:text-[var(--text-secondary)]
              prose-strong:text-[var(--text-primary)]
              prose-a:text-[var(--primary)]
              prose-ul:text-[var(--text-secondary)]
              prose-ol:text-[var(--text-secondary)]
            "
                        dangerouslySetInnerHTML={{ __html: announcement.content }}
                    />

                    {/* Tags */}
                    {announcement.tags.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-[var(--border-light)] animate-fade-in">
                            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Tags:</h3>
                            <div className="flex flex-wrap gap-2">
                                {announcement.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-[var(--text-secondary)] text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Back Button */}
                    <div className="mt-12 animate-fade-in">
                        <button
                            onClick={() => router.push('/')}
                            className="flex items-center gap-2 text-[var(--primary)] hover:text-[var(--primary-dark)] font-medium transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali ke Beranda
                        </button>
                    </div>
                </article>
            </main>
        </div>
    );
}
