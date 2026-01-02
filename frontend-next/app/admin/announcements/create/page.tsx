'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateAnnouncement() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        category: '',
        tags: '',
        is_pinned: false,
        status: 'draft' as 'published' | 'draft',
    });

    const [imageFile, setImageFile] = useState<File | null>(null);

    const categories = ['Penting', 'Akademik', 'Event', 'Umum'];

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

            // Create FormData for file upload
            const data = new FormData();
            data.append('title', formData.title);
            data.append('content', formData.content);
            data.append('status', formData.status);

            // Add optional fields if provided
            if (formData.excerpt) {
                data.append('excerpt', formData.excerpt);
            }

            if (formData.category) {
                data.append('category', formData.category);
            }

            // Handle tags - convert to JSON array
            if (formData.tags.trim()) {
                const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
                data.append('tags', JSON.stringify(tagsArray));
            }

            // Add is_pinned as string '1' or '0'
            data.append('is_pinned', formData.is_pinned ? '1' : '0');

            if (imageFile) {
                data.append('image', imageFile);
            }

            const response = await fetch('http://localhost:8000/api/admin/announcements', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    // Don't set Content-Type for FormData - browser will set it with boundary
                },
                body: data,
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Failed to create announcement');
            }

            // Get the created announcement ID from response
            const createdId = result.data?.id || result.data?.announcement?.id;

            alert('✅ Pengumuman berhasil dibuat!');

            // Redirect to view the new announcement  
            if (createdId) {
                router.push(`/announcement/${createdId}`);
            } else {
                // Fallback to admin list if no ID
                router.push('/admin/announcements');
            }
        } catch (error: any) {
            console.error('Error creating announcement:', error);
            alert('❌ ' + (error.message || 'Gagal membuat pengumuman. Silakan coba lagi.'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-8 relative">
            {/* Loading Overlay */}
            {isLoading && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white dark:bg-[var(--surface)] rounded-2xl p-8 shadow-2xl max-w-sm mx-4 animate-fade-in">
                        <div className="text-center">
                            <div className="inline-block w-16 h-16 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" />
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                                Menyimpan Pengumuman...
                            </h3>
                            <p className="text-[var(--text-secondary)]">
                                Mohon tunggu sebentar
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <button
                        onClick={() => router.back()}
                        disabled={isLoading}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                    >
                        <svg className="w-6 h-6 text-[var(--text-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Buat Pengumuman Baru</h1>
                        <p className="text-[var(--text-secondary)]">Lengkapi form di bawah untuk membuat pengumuman</p>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-4xl">
                <div className="bg-white dark:bg-[var(--surface)] rounded-2xl border border-[var(--border-light)] p-8 space-y-6">
                    {/* Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Judul Pengumuman <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                            placeholder="Masukkan judul pengumuman..."
                        />
                    </div>

                    {/* Excerpt */}
                    <div>
                        <label htmlFor="excerpt" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Ringkasan
                        </label>
                        <textarea
                            id="excerpt"
                            value={formData.excerpt}
                            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                            rows={3}
                            maxLength={250}
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)] resize-none"
                            placeholder="Ringkasan singkat untuk card preview..."
                        />
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                            {formData.excerpt.length} / 250 karakter
                        </p>
                    </div>

                    {/* Content */}
                    <div>
                        <label htmlFor="content" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Konten Lengkap <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="content"
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            required
                            rows={12}
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)] resize-none font-mono text-sm"
                            placeholder="Tulis konten pengumuman (mendukung HTML)..."
                        />
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                            Anda dapat menggunakan HTML untuk formatting (contoh: &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt;, &lt;ul&gt;, dll)
                        </p>
                    </div>

                    {/* Category */}
                    <div>
                        <label htmlFor="category" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Kategori
                        </label>
                        <select
                            id="category"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                        >
                            <option value="">Pilih kategori...</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Tags */}
                    <div>
                        <label htmlFor="tags" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Tags
                        </label>
                        <input
                            id="tags"
                            type="text"
                            value={formData.tags}
                            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                            placeholder="libur, akademik, penting (pisahkan dengan koma)"
                        />
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                            Pisahkan dengan koma. Contoh: libur, akademik, semester
                        </p>
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label htmlFor="image" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Gambar (Optional)
                        </label>
                        <input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                        />
                        {imageFile && (
                            <p className="mt-2 text-sm text-green-600">
                                ✓ File selected: {imageFile.name}
                            </p>
                        )}
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                            Format: JPG, PNG, WebP | Max: 5MB
                        </p>
                    </div>

                    {/* Pin Toggle */}
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
                        <input
                            id="is_pinned"
                            type="checkbox"
                            checked={formData.is_pinned}
                            onChange={(e) => setFormData({ ...formData, is_pinned: e.target.checked })}
                            className="w-5 h-5 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
                        />
                        <label htmlFor="is_pinned" className="flex items-center gap-2 cursor-pointer">
                            <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
                            </svg>
                            <div>
                                <div className="font-semibold text-[var(--text-primary)]">Pin ke atas</div>
                                <div className="text-xs text-[var(--text-secondary)]">
                                    Pengumuman akan ditampilkan di bagian paling atas
                                </div>
                            </div>
                        </label>
                    </div>

                    {/* Status */}
                    <div>
                        <label htmlFor="status" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                            Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            id="status"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value as 'published' | 'draft' })}
                            required
                            className="w-full px-4 py-3 border-2 border-[var(--border-light)] rounded-xl focus:border-[var(--primary)] focus:outline-none transition-colors bg-white dark:bg-[var(--surface)] text-[var(--text-primary)]"
                        >
                            <option value="published">Published (Langsung tampil)</option>
                            <option value="draft">Draft (Simpan dulu)</option>
                        </select>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-6 border-t border-[var(--border-light)]">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`
                flex items-center gap-2 btn-primary px-8
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Publikasikan
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="px-8 py-3 rounded-xl border-2 border-[var(--border-light)] text-[var(--text-primary)] font-semibold hover:border-[var(--border)] transition-colors"
                        >
                            Batal
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
