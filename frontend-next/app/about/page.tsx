'use client';

import Header from '@/components/Header';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
    const router = useRouter();

    const features = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Real-time Updates',
            description: 'Pengumuman diperbarui secara otomatis setiap 30 detik untuk informasi terkini.',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            ),
            title: 'Pencarian Cepat',
            description: 'Temukan pengumuman dengan mudah menggunakan fitur pencarian dan filter kategori.',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            ),
            title: 'Responsive Design',
            description: 'Akses dari perangkat apapun - desktop, tablet, atau smartphone dengan tampilan optimal.',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: 'Aman & Terpercaya',
            description: 'Sistem autentikasi yang kuat untuk memastikan hanya admin yang dapat mengelola konten.',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            ),
            title: 'Rich Content',
            description: 'Dukungan penuh untuk HTML, gambar, dan formatting untuk pengumuman yang menarik.',
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
            ),
            title: 'Arsip Lengkap',
            description: 'Akses riwayat pengumuman dengan sistem arsip yang terorganisir berdasarkan waktu.',
        },
    ];

    const stats = [
        { label: 'Pengumuman Aktif', value: '100+' },
        { label: 'Kategori', value: '4' },
        { label: 'Pengguna', value: '1000+' },
        { label: 'Uptime', value: '99.9%' },
    ];

    const team = [
        {
            name: 'Frontend',
            role: 'Next.js 16 + TypeScript',
            description: 'Modern React framework dengan App Router',
        },
        {
            name: 'Backend',
            role: 'Laravel 11 API',
            description: 'RESTful API dengan authentication',
        },
        {
            name: 'Database',
            role: 'MySQL',
            description: 'Penyimpanan data yang andal',
        },
        {
            name: 'Styling',
            role: 'TailwindCSS 4',
            description: 'Design system modern',
        },
    ];

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white py-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in">
                        <div className="inline-block p-4 bg-white/20 rounded-2xl mb-6">
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Tentang Platform
                        </h1>
                        <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
                            Platform Pengumuman Digital yang modern, cepat, dan mudah digunakan untuk menyampaikan informasi penting kepada seluruh civitas akademika.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white dark:bg-[var(--surface)] border-y border-[var(--border-light)]">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-[var(--text-secondary)]">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6 text-center animate-fade-in">
                            Apa itu Pengumuman Digital?
                        </h2>
                        <div className="prose prose-lg dark:prose-invert max-w-none animate-fade-in">
                            <p className="text-[var(--text-secondary)] leading-relaxed text-center mb-8">
                                Pengumuman Digital adalah platform berbasis web yang dirancang untuk memudahkan penyampaian informasi, pengumuman, dan berita penting secara real-time. Dengan antarmuka yang intuitif dan fitur-fitur canggih, kami memastikan bahwa setiap informasi sampai kepada yang membutuhkan dengan cepat dan efisien.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-gray-50 dark:bg-gray-900/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12 animate-fade-in">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                            Fitur Unggulan
                        </h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            Platform kami dilengkapi dengan berbagai fitur untuk memberikan pengalaman terbaik
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-[var(--surface)] rounded-2xl border border-[var(--border-light)] p-6 hover:shadow-xl transition-all duration-300 animate-fade-in group hover:-translate-y-1"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12 animate-fade-in">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                            Teknologi yang Digunakan
                        </h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            Dibangun dengan teknologi modern dan terpercaya
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {team.map((tech, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-[var(--surface)] rounded-2xl border-2 border-[var(--border-light)] p-6 text-center hover:border-[var(--primary)] transition-all duration-300 animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold gradient-text">
                                        {tech.name.charAt(0)}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                                    {tech.name}
                                </h3>
                                <p className="text-sm font-medium text-[var(--primary)] mb-2">
                                    {tech.role}
                                </p>
                                <p className="text-sm text-[var(--text-secondary)]">
                                    {tech.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Siap Mendapatkan Informasi Terkini?
                        </h2>
                        <p className="text-xl opacity-90 mb-8">
                            Kembali ke beranda untuk melihat pengumuman terbaru dan penting
                        </p>
                        <button
                            onClick={() => router.push('/')}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--primary)] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Kembali ke Beranda
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white dark:bg-[var(--surface)] border-t border-[var(--border-light)] py-8">
                <div className="container mx-auto px-4">
                    <div className="text-center text-[var(--text-secondary)] text-sm">
                        <p>&copy; 2024 Pengumuman Digital. Platform informasi terkini.</p>
                        <p className="mt-2">
                            Built with <span className="text-red-500">❤</span> using Next.js, TypeScript & TailwindCSS
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
