'use client';

import { useState } from 'react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-2xl">
            <div className={`
        relative flex items-center
        transition-all duration-300
        ${isFocused ? 'scale-[1.02]' : 'scale-100'}
      `}>
                {/* Search Icon */}
                <div className="absolute left-4 pointer-events-none">
                    <svg
                        className={`w-5 h-5 transition-colors ${isFocused ? 'text-[var(--primary)]' : 'text-[var(--text-muted)]'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                {/* Input Field */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Cari pengumuman..."
                    className={`
            w-full pl-12 pr-4 py-4 
            rounded-2xl 
            bg-white dark:bg-[var(--surface)]
            border-2 
            ${isFocused ? 'border-[var(--primary)] shadow-lg shadow-indigo-500/20' : 'border-[var(--border-light)]'}
            text-[var(--text-primary)]
            placeholder:text-[var(--text-muted)]
            transition-all duration-300
            focus:outline-none
          `}
                />

                {/* Clear Button */}
                {query && (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('');
                            onSearch('');
                        }}
                        className="absolute right-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <svg className="w-5 h-5 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Search Button - Mobile */}
            <button
                type="submit"
                className="md:hidden mt-3 w-full btn-primary"
            >
                Cari
            </button>
        </form>
    );
}
