'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import AnnouncementCard from '@/components/AnnouncementCard';
import { Announcement, AnnouncementCategory } from '@/types/announcement';

// Categories for filtering
const mockCategories: AnnouncementCategory[] = [
  { id: '1', name: 'Penting', color: '#ef4444', icon: '🔴' },
  { id: '2', name: 'Akademik', color: '#3b82f6', icon: '📚' },
  { id: '3', name: 'Event', color: '#8b5cf6', icon: '🎉' },
  { id: '4', name: 'Umum', color: '#10b981', icon: '📢' },
];

export default function Home() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState<Announcement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch announcements from backend - NO CACHE, always fresh
  useEffect(() => {
    // Fetch fresh data from API
    const fetchAnnouncements = async () => {
      try {
        // Add timestamp to prevent browser caching
        const timestamp = new Date().getTime();
        const response = await fetch(`/api/announcements?t=${timestamp}`, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          cache: 'no-store', // Disable Next.js cache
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
            excerpt: item.content.substring(0, 150) + '...', // Generate excerpt from content
            category: item.category || 'Umum',
            author: item.created_by || 'Admin',
            publishedAt: item.published_at,
            imageUrl: item.image_url || '/placeholder.jpg',
            isPinned: item.is_pinned === 1 || item.is_pinned === true,
            isArchived: item.status === 'archived',
            tags: Array.isArray(item.tags) ? item.tags : [],
            views: item.views || 0,
          }));

          console.log('✅ Announcements loaded (realtime):', mappedData.length);
          console.log('📋 Sample announcement:', mappedData[0]); // Debug category
          setAnnouncements(mappedData);
        } else {
          setAnnouncements([]);
        }
      } catch (error) {
        console.error('❌ Error fetching announcements:', error);
        // Don't clear announcements on error, keep showing last successful fetch
      } finally {
        setIsLoading(false);
      }
    };

    // Initial fetch
    fetchAnnouncements();

    // Auto-refresh every 5 seconds for realtime updates
    const interval = setInterval(fetchAnnouncements, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter announcements based on category and search
  useEffect(() => {
    let filtered = announcements;

    // Filter by category
    if (selectedCategory !== 'all') {
      const categoryName = mockCategories.find(c => c.id === selectedCategory)?.name;
      filtered = filtered.filter(a => a.category === categoryName);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredAnnouncements(filtered);
  }, [selectedCategory, searchQuery, announcements]);



  const pinnedAnnouncements = filteredAnnouncements.filter(a => a.isPinned);
  const regularAnnouncements = filteredAnnouncements.filter(a => !a.isPinned);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white py-20">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" style={{ animationDelay: '0s' }} />
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Informasi Terkini
              <span className="block text-3xl md:text-4xl mt-2 opacity-90">untuk Anda</span>
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Dapatkan update pengumuman dan berita penting secara real-time
            </p>

            {/* Search Bar */}
            <div className="mt-8">
              <SearchBar onSearch={setSearchQuery} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Loading State */}
        {isLoading ? (
          <div className="space-y-12">
            {/* Category Filter Skeleton */}
            <div className="animate-fade-in">
              <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse" />
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="h-10 w-24 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
                ))}
              </div>
            </div>

            {/* Pinned Skeleton */}
            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-yellow-200 dark:bg-yellow-800 rounded animate-pulse" />
                <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                      {/* Image Skeleton */}
                      <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer" />
                      {/* Content Skeleton */}
                      <div className="p-6 space-y-3">
                        <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="space-y-2">
                          <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                          <div className="h-3 w-5/6 bg-gray-200 dark:bg-gray-700 rounded" />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Regular Announcements Skeleton */}
            <section>
              <div className="h-8 w-56 bg-gray-200 dark:bg-gray-700 rounded mb-6 animate-pulse" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                      <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer" />
                      <div className="p-6 space-y-3">
                        <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="space-y-2">
                          <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                          <div className="h-3 w-5/6 bg-gray-200 dark:bg-gray-700 rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Loading Text */}
            <div className="text-center py-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-full">
                <div className="w-5 h-5 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">Memuat pengumuman...</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Category Filter */}
            <div className="mb-8 animate-fade-in">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Kategori</h3>
              <CategoryFilter
                categories={mockCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            {/* Pinned Announcements */}
            {pinnedAnnouncements.length > 0 && (
              <section className="mb-12 animate-fade-in">
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Pengumuman Penting</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pinnedAnnouncements.map((announcement, index) => (
                    <div key={announcement.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-fade-in">
                      <AnnouncementCard announcement={announcement} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Regular Announcements */}
            <section className="animate-fade-in">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
                {selectedCategory === 'all' ? 'Semua Pengumuman' : 'Hasil Filter'}
                <span className="text-base font-normal text-[var(--text-secondary)] ml-2">
                  ({regularAnnouncements.length} pengumuman)
                </span>
              </h3>

              {regularAnnouncements.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularAnnouncements.map((announcement, index) => (
                    <div key={announcement.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-fade-in">
                      <AnnouncementCard announcement={announcement} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <svg className="w-24 h-24 mx-auto text-[var(--text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <h4 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                    Tidak ada pengumuman
                  </h4>
                  <p className="text-[var(--text-secondary)]">
                    Tidak ditemukan pengumuman yang sesuai dengan pencarian Anda.
                  </p>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[var(--surface)] border-t border-[var(--border-light)] mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-[var(--text-secondary)] text-sm">
            <p>&copy; 2024 Pengumuman Digital. Platform informasi terkini.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
