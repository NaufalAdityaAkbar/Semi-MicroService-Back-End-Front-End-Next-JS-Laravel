export default function Header() {
    return (
        <header className="glass sticky top-0 z-50 border-b border-[var(--border-light)]">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold gradient-text">Pengumuman Digital</h1>
                            <p className="text-xs text-[var(--text-muted)]">Informasi Terkini</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        <a href="/" className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors">
                            Beranda
                        </a>
                        <a href="/archive" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                            Arsip
                        </a>
                        <a href="/about" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                            Tentang
                        </a>
                    </nav>

                    {/* Notification Bell */}
                    <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <svg className="w-6 h-6 text-[var(--text-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        {/* Notification Badge */}
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse-slow" />
                    </button>
                </div>
            </div>
        </header>
    );
}
