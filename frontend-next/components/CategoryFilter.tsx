'use client';

import { AnnouncementCategory } from '@/types/announcement';

interface CategoryFilterProps {
    categories: AnnouncementCategory[];
    selectedCategory: string;
    onSelectCategory: (categoryId: string) => void;
}

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-3">
            <button
                onClick={() => onSelectCategory('all')}
                className={`
          px-5 py-2.5 rounded-full font-medium text-sm
          transition-all duration-300
          ${selectedCategory === 'all'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-white dark:bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border-light)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
                    }
        `}
            >
                Semua
            </button>

            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    className={`
            px-5 py-2.5 rounded-full font-medium text-sm
            transition-all duration-300 flex items-center gap-2
            ${selectedCategory === category.id
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                            : 'bg-white dark:bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border-light)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
                        }
          `}
                >
                    <span className={`text-lg ${selectedCategory === category.id ? '' : 'opacity-60'}`}>
                        {category.icon}
                    </span>
                    {category.name}
                </button>
            ))}
        </div>
    );
}
