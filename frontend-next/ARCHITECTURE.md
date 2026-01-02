# 📱 Complete Digital Announcement Application - Semi-Microservice Architecture

## 🏗️ SYSTEM ARCHITECTURE OVERVIEW

```
┌──────────────────────────────────────────────────────────────────┐
│                     CLOUD (FRONTEND)                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │              Next.js Application                           │  │
│  │  ┌──────────────────┐    ┌──────────────────┐             │  │
│  │  │  Public Pages    │    │   Admin Panel    │             │  │
│  │  │  (No Auth)       │    │  (Protected)     │             │  │
│  │  └──────────────────┘    └──────────────────┘             │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────┬────────────────────────────────────┘
                              │
                         REST API
                          (HTTPS)
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                  LOCAL SERVER (DOCKER)                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Docker Compose Stack                                      │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │  │
│  │  │   Laravel    │  │   MySQL      │  │  Asset Storage   │ │  │
│  │  │   Backend    │  │   Database   │  │  Container       │ │  │
│  │  │   (API)      │  │              │  │  (Images/Media)  │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────┘ │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🌐 FRONTEND (NEXT.JS) - DETAILED DESIGN

### **1. PUBLIC LANDING PAGE** (No Authentication Required)

#### **A. Homepage (`/`)**

**Purpose:** Digital signage display showing latest announcements

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│ 🎨 HEADER (Glassmorphism Effect)                                │
│  [Logo] Pengumuman Digital                    [🔔 Live] [⚙️]   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🌟 HERO SECTION (Gradient Background + Animations)              │
│                                                                  │
│         📢 INFORMASI TERKINI UNTUK ANDA                         │
│       Dapatkan update pengumuman real-time                      │
│                                                                  │
│    [🔍 Search Bar - Auto-complete dengan animasi]               │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🏷️ CATEGORY FILTER                                              │
│  [🔴 Semua] [📚 Akademik] [🎉 Event] [📢 Umum] [🔥 Penting]    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📊 STATS CARDS (Auto-refresh setiap 30 detik)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │    12    │  │    3     │  │   5.4K   │  │    234   │       │
│  │  Total   │  │ Dipasang │  │  Views   │  │  Hari ini│       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📌 PINNED ANNOUNCEMENTS (Priority Display)                      │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────────┐│
│  │ 📌               │  │ 📌               │  │ 📌             ││
│  │ ┌─────────────┐  │  │ ┌─────────────┐  │  │ ┌────────────┐││
│  │ │   IMAGE     │  │  │ │   IMAGE     │  │  │ │   IMAGE    │││
│  │ └─────────────┘  │  │ └─────────────┘  │  │ └────────────┘││
│  │ Judul Pengumuman │  │ Judul Penting   │  │ Workshop 2024 ││
│  │ Excerpt text...  │  │ Excerpt text... │  │ Excerpt text..││
│  │ 📅 15 Des 2024   │  │ 📅 14 Des 2024  │  │ 📅 13 Des 2024││
│  │ 👁 1.2K views    │  │ 👁 856 views    │  │ 👁 2.3K views ││
│  └──────────────────┘  └──────────────────┘  └────────────────┘│
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📰 ALL ANNOUNCEMENTS (Grid Layout)                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Image   │  │  Image   │  │  Image   │  │  Image   │       │
│  │  Title   │  │  Title   │  │  Title   │  │  Title   │       │
│  │  Excerpt │  │  Excerpt │  │  Excerpt │  │  Excerpt │       │
│  │  Date    │  │  Date    │  │  Date    │  │  Date    │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                  │
│  [... More Cards with Infinite Scroll or Pagination ...]        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🦶 FOOTER                                                        │
│   © 2024 Pengumuman Digital | Platform Informasi Terkini       │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ **Auto-refresh**: Polling API setiap 30 detik untuk update terbaru
- ✅ **Slideshow Mode**: Tombol untuk aktifkan full-screen slideshow (5s per slide)
- ✅ **Real-time Stats**: Total announcements, pinned, views
- ✅ **Smooth Animations**: Fade-in, slide-in, hover effects
- ✅ **Category Filtering**: Client-side filtering berdasarkan kategori
- ✅ **Search**: Real-time search di judul dan excerpt
- ✅ **Responsive Design**: 
  - **TV (1920px+)**: 4 columns, large text
  - **Desktop (1024-1920px)**: 3 columns
  - **Tablet (768-1024px)**: 2 columns
  - **Mobile (< 768px)**: 1 column

**Component Hierarchy:**
```
HomePage (app/page.tsx)
├── Header (components/Header.tsx)
├── HeroSection (inline)
├── SearchBar (components/SearchBar.tsx)
├── CategoryFilter (components/CategoryFilter.tsx)
├── StatsCards (inline)
├── PinnedSection
│   └── AnnouncementCard[] (components/AnnouncementCard.tsx)
└── AllAnnouncementsSection
    └── AnnouncementCard[] (components/AnnouncementCard.tsx)
```

**State Management:**
```typescript
// Local state (useState)
- announcements: Announcement[]
- filteredAnnouncements: Announcement[]
- selectedCategory: string
- searchQuery: string
- isLoading: boolean
- isSlideshowMode: boolean

// Auto-refresh effect
useEffect(() => {
  const interval = setInterval(() => {
    fetchAnnouncements();
  }, API_CONFIG.refreshInterval); // 30s default
  
  return () => clearInterval(interval);
}, []);
```

---

#### **B. Detail Page (`/announcement/[id]`)**

**Purpose:** Full content view of single announcement

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│ 📍 BREADCRUMB                                                    │
│  Home > Detail Pengumuman                                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📋 ANNOUNCEMENT HEADER                                           │
│  [🔴 Penting]                                                    │
│                                                                  │
│  Pengumuman Libur Semester Genap 2024                           │
│                                                                  │
│  👤 Admin Akademik  📅 15 Des 2024, 10:00  👁 1,234 views       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🎬 FEATURED IMAGE (Full Width, Responsive)                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │                  [ANNOUNCEMENT IMAGE]                     │  │
│  │                 (Aspect Ratio 16:9)                       │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🎯 ACTION BUTTONS                                                │
│  [🔗 Share]  [📑 Bookmark]  [🖨️ Print]                          │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📄 FULL CONTENT (Rich Text / HTML)                              │
│                                                                  │
│  ## Informasi Penting Libur Semester                            │
│                                                                  │
│  Kepada seluruh mahasiswa,                                      │
│                                                                  │
│  Dengan hormat kami sampaikan bahwa libur semester genap        │
│  tahun akademik 2024 akan dilaksanakan dengan ketentuan...      │
│                                                                  │
│  ### Jadwal Libur                                               │
│  • Mulai: Senin, 25 Desember 2024                              │
│  • Selesai: Jumat, 5 Januari 2025                              │
│  • Masuk kembali: Senin, 8 Januari 2025                        │
│                                                                  │
│  [... Full HTML Content ...]                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🏷️ TAGS                                                          │
│  #libur  #akademik  #semester  #2024                            │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ← Kembali ke Beranda                                            │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ Full-width responsive image
- ✅ Share functionality (Web Share API / Copy link)
- ✅ Print-friendly layout
- ✅ Rich HTML content support
- ✅ Tag navigation
- ✅ Increment view counter on page load

---

### **2. ADMIN PANEL** (Hidden Route - Protected)

#### **A. Login Page (`/admin/login`)**

**Purpose:** Authentication gateway for admins

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│                    [X] Close (Back to home)                      │
│                                                                  │
│               🎨 Gradient Animated Background                    │
│                                                                  │
│             ┌─────────────────────────────────┐                 │
│             │                                 │                 │
│             │  ┌───────────────────────────┐  │                 │
│             │  │      🔐 ADMIN LOGIN       │  │                 │
│             │  │                           │  │                 │
│             │  │  📧 Email                 │  │                 │
│             │  │  [_________________]      │  │                 │
│             │  │                           │  │                 │
│             │  │  🔑 Password              │  │                 │
│             │  │  [_________________]      │  │                 │
│             │  │                           │  │                 │
│             │  │  [✓] Remember me          │  │                 │
│             │  │                           │  │                 │
│             │  │  [🚀 MASUK]              │  │                 │
│             │  │                           │  │                 │
│             │  │  ← Kembali ke Beranda     │  │                 │
│             │  └───────────────────────────┘  │                 │
│             │                                 │                 │
│             └─────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ Email & password validation
- ✅ Error handling dengan pesan jelas
- ✅ Loading state saat proses login
- ✅ JWT token storage di localStorage
- ✅ Auto-redirect to dashboard setelah login sukses

**State & Flow:**
```typescript
// State
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [isLoading, setIsLoading] = useState(false);

// Login Flow
1. User submit form
2. Validate input
3. Call API: POST /api/auth/login
4. Receive { user, token }
5. Store token & user to localStorage
6. Update AuthContext state
7. Redirect to /admin/dashboard
```

---

#### **B. Admin Dashboard (`/admin/dashboard`)**

**Purpose:** Overview & quick actions for admin

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│ 🏠 SIDEBAR (Fixed Left)                                          │
│  ┌──────────────────┐                                           │
│  │ 🎯 Logo          │    MAIN CONTENT AREA                      │
│  │ Pengumuman       │                                           │
│  │ Digital          │   ┌────────────────────────────┐          │
│  ├──────────────────┤   │ 📊 DASHBOARD               │          │
│  │                  │   │ Selamat datang, Admin!     │          │
│  │ [🏠 Dashboard]   │   └────────────────────────────┘          │
│  │  📢 Pengumuman   │                                           │
│  │                  │   ┌─ STATISTICS CARDS ──────────┐         │
│  │                  │   │ ┌──────┐┌──────┐┌──────┐┌──────┐│    │
│  ├──────────────────┤   │ │  12  ││  3   ││ 5.4K ││ Archived││  │
│  │ 👤 Admin Name    │   │ │Total ││Pinned││Views ││    2   ││  │
│  │ admin@email.com  │   │ └──────┘└──────┘└──────┘└──────┘│    │
│  │ [🚪 Logout]      │   └────────────────────────────────┘      │
│  │                  │                                           │
│  │ 🌐 Lihat Website │   ┌─ QUICK ACTIONS ────────────┐         │
│  └──────────────────┘   │ ┌──────────────────────┐  │          │
│                         │ │ 📝 Buat Pengumuman   │  │          │
│                         │ │ [➕ Buat Sekarang]  │  │          │
│                         │ └──────────────────────┘  │          │
│                         │                           │          │
│                         │ ┌──────────────────────┐  │          │
│                         │ │ 📋 Kelola Semua      │  │          │
│                         │ │ [👀 Lihat Semua]    │  │          │
│                         │ └──────────────────────┘  │          │
│                         └───────────────────────────┘          │
│                                                                  │
│                         ┌─ RECENT ACTIVITY ──────────┐          │
│                         │ • Pengumuman baru dibuat   │          │
│                         │   2 jam yang lalu          │          │
│                         │ • Edit: Libur Semester     │          │
│                         │   5 jam yang lalu          │          │
│                         │ • Archived: Event Lama     │          │
│                         │   1 hari yang lalu         │          │
│                         └────────────────────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ Real-time statistics (total, pinned, archived, views)
- ✅ Quick create button
- ✅ Recent activity feed
- ✅ Persistent sidebar navigation
- ✅ User profile display
- ✅ Link to public website

---

#### **C. Manage Announcements (`/admin/announcements`)**

**Purpose:** CRUD operations on announcements

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│ 📋 KELOLA PENGUMUMAN                   [➕ Buat Baru]          │
│ Atur dan kelola semua pengumuman                                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ [🔍 Search: _______________]  [Filter: Active ▼] [Sort: Date ▼]│
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ TABLE VIEW (Responsive with horizontal scroll)                  │
│ ┌─────┬──────────────┬──────────┬────────┬───────┬──────────┐  │
│ │ IMG │ TITLE        │ CATEGORY │ STATUS │ VIEWS │ ACTIONS  │  │
│ ├─────┼──────────────┼──────────┼────────┼───────┼──────────┤  │
│ │ 📌  │ Libur        │ Penting  │ Pinned │ 1.2K  │ 👁 ✏️ 🗑️│  │
│ │ [█] │ Semester     │          │ Active │       │          │  │
│ ├─────┼──────────────┼──────────┼────────┼───────┼──────────┤  │
│ │     │ Workshop     │ Event    │ Active │ 856   │ 👁 ✏️ 🗑️│  │
│ │ [█] │ React        │          │        │       │          │  │
│ ├─────┼──────────────┼──────────┼────────┼───────┼──────────┤  │
│ │     │ Beasiswa     │ Penting  │ Active │ 1.8K  │ 👁 ✏️ 🗑️│  │
│ │ [█] │ Prestasi     │          │        │       │          │  │
│ ├─────┼──────────────┼──────────┼────────┼───────┼──────────┤  │
│ │ 📦  │ Event Lama   │ Event    │Archive │ 345   │ 👁 ✏️ 🗑️│  │
│ │ [█] │ 2023         │          │        │       │          │  │
│ └─────┴──────────────┴──────────┴────────┴───────┴──────────┘  │
│                                                                  │
│ Showing 4 of 14 announcements                  [← 1 2 3 →]     │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ Table view dengan thumbnail image
- ✅ Search announcements
- ✅ Filter by status (Active, Pinned, Archived)
- ✅ Pin/Unpin dengan click
- ✅ Quick actions: View, Edit, Delete
- ✅ Archive/Unarchive functionality  
- ✅ Pagination or infinite scroll
- ✅ Bulk actions (optional)

**Actions:**
```typescript
// View - Open detail in new tab
// Edit - Navigate to /admin/announcements/edit/[id]
// Delete - Show confirmation, call DELETE API
// Pin - Toggle pin status
// Archive - Toggle archive status
```

---

#### **D. Create Announcement (`/admin/announcements/create`)**

**Purpose:** Form to create new announcement

**UI Components:**
```
┌─────────────────────────────────────────────────────────────────┐
│ [← Back] 📝 BUAT PENGUMUMAN BARU                                │
│ Lengkapi form di bawah untuk membuat pengumuman                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ FORM (Max-width container, clean design)                        │
│                                                                  │
│ Judul Pengumuman *                                              │
│ [_____________________________________________]                  │
│                                                                  │
│ Ringkasan (untuk preview di card) *                             │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ 150/200 characters                                              │
│                                                                  │
│ Konten Lengkap (HTML Support) *                                 │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│ [_____________________________________________]                  │
│                                                                  │
│ Kategori *                                                      │
│ [Penting     ▼]                                                 │
│                                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ 🖼️  UPLOAD GAMBAR *  (Required for digital signage)         ││
│ │                                                              ││
│ │     ┌─────────────────────────────────────┐                 ││
│ │     │  📷  Click to browse or             │                 ││
│ │     │      Drag & drop image here         │                 ││
│ │     │                                     │                 ││
│ │     │  Recommended: 1920x1080 (16:9)      │                 ││
│ │     │  Max size: 5MB                      │                 ││
│ │     │  Format: JPG, PNG, WebP             │                 ││
│ │     └─────────────────────────────────────┘                 ││
│ │                                                              ││
│ │  Preview:                                                    ││
│ │  ┌─────────────────────────────────────┐                    ││
│ │  │ [Image Preview dengan crop aspect]  │                    ││
│ │  └─────────────────────────────────────┘                    ││
│ │  filename.jpg (2.3 MB) [X Remove]                           ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│ Tags (pisahkan dengan koma)                                     │
│ [libur, akademik, semester]                                     │
│                                                                  │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ ☑️ Pasang di atas (Pin)                                    │  │
│ │   Pengumuman akan selalu ditampilkan di bagian atas        │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ ☐ Arsipkan                                                 │  │
│ │   Pengumuman tidak ditampilkan di public page              │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ─────────────────────────────────────────────────────────────  │
│                                                                  │
│ [🚀 Publikasikan]  [Batal]                                      │
└─────────────────────────────────────────────────────────────────┘
```

**Features:**
- ✅ **Image Upload**: Drag & drop or click to browse
- ✅ **Image Preview**: Show selected image before upload
- ✅ **Image Validation**: Size, format, dimensions
- ✅ **Form Validation**: All required fields checked
- ✅ **Character Counter**: For excerpt field
- ✅ **HTML Support**: Rich text content
- ✅ **Pin Toggle**: Mark as important
- ✅ **Archive Toggle**: Hide from public
- ✅ **Tags Input**: Comma-separated tags
- ✅ **Loading State**: During upload & save

**Upload Flow:**
```typescript
1. User selects image file
2. Validate file (size, type, dimensions)
3. Show preview
4. On form submit:
   a. Create FormData object
   b. Append all form fields
   c. Append image file
   d. POST to /api/admin/announcements with multipart/form-data
   e. Backend saves image to asset container
   f. Backend returns announcement with imageUrl
5. Redirect to /admin/announcements
```

---

#### **E. Edit Announcement (`/admin/announcements/edit/[id]`)**

**Purpose:** Update existing announcement

**UI:** Similar to Create form, but:
- Form fields pre-filled from API
- Image preview shows existing image
- Option to replace image or keep existing
- "Simpan Perubahan" button instead of "Publikasikan"

---

## 📂 PAGE STRUCTURE & ROUTING

### **Public Routes (No Auth Required)**
```
/                           → Landing page (homepage)
/announcement/[id]          → Detail page
```

### **Admin Routes (Hidden, Auth Required)**
```
/admin/login                → Login page (no auth check)
/admin/dashboard            → Main dashboard
/admin/announcements        → Manage list
/admin/announcements/create → Create form
/admin/announcements/edit/[id] → Edit form
```

### **Route Protection Logic**
```typescript
// In app/admin/layout.tsx
useEffect(() => {
  // Skip if login page
  if (pathname === '/admin/login') return;
  
  // Check authentication
  if (!isAuthenticated && !isLoading) {
    router.push('/admin/login');
  }
}, [isAuthenticated, isLoading, pathname]);
```

---

## 🎨 COMPONENT HIERARCHY

```
RootLayout
└── AuthProvider
    ├── PUBLIC SECTION
    │   ├── Header
    │   ├── HomePage
    │   │   ├── SearchBar
    │   │   ├── CategoryFilter
    │   │   └── AnnouncementCard (multiple)
    │   └── DetailPage
    │       └── Header
    │
    └── ADMIN SECTION
        └── AdminLayout
            ├── Sidebar (navigation, user, logout)
            └── Content Area
                ├── LoginPage
                ├── Dashboard
                ├── ManageAnnouncements
                ├── CreateForm
                │   └── ImageUploader
                └── EditForm
                    └── ImageUploader
```

---

## 🔄 STATE MANAGEMENT

### **Global State (Context API)**
```typescript
// contexts/AuthContext.tsx
{
  user: User | null,
  isLoading: boolean,
  isAuthenticated: boolean,
  login(credentials): Promise<void>,
  logout(): void
}
```

### **Component Local State (useState)**
```typescript
// HomePage
- announcements: Announcement[]
- filteredAnnouncements: Announcement[]
- selectedCategory: string
- searchQuery: string
- isLoading: boolean
- isSlideshowMode: boolean

// CreateForm / EditForm
- formData: AnnouncementFormData
- imageFile: File | null
- imagePreview: string | null
- isUploading: boolean
- errors: Record<string, string>
```

### **Persistent State (localStorage)**
```typescript
- token: string (JWT)
- user: JSON string (User object)
```

---

## 🌐 API INTEGRATION

### **Environment Variables**
```typescript
// lib/api-config.ts
export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  assetURL: process.env.NEXT_PUBLIC_ASSET_URL,
  refreshInterval: parseInt(process.env.NEXT_PUBLIC_REFRESH_INTERVAL),
  slideshowInterval: parseInt(process.env.NEXT_PUBLIC_SLIDESHOW_INTERVAL),
};
```

### **API Helper Functions**
```typescript
// lib/api-config.ts
export const apiClient = {
  get(endpoint, requireAuth),
  post(endpoint, data, requireAuth),
  put(endpoint, data, requireAuth),
  delete(endpoint, requireAuth),
  uploadFile(endpoint, formData, requireAuth)
};

export const getAssetURL = (path: string) => {
  return `${API_CONFIG.assetURL}/${path}`;
};
```

### **Usage Example**
```typescript
// Fetch announcements
const data = await apiClient.get('/announcements', false);

// Create announcement with image
const formData = new FormData();
formData.append('title', title);
formData.append('excerpt', excerpt);
formData.append('content', content);
formData.append('category', category);
formData.append('image', imageFile);
formData.append('isPinned', isPinned.toString());
formData.append('tags', JSON.stringify(tags));

const result = await apiClient.uploadFile('/admin/announcements', formData);

// Display image
<img src={getAssetURL(announcement.imageUrl)} alt={announcement.title} />
```

---

## 📱 RESPONSIVE BREAKPOINTS

```css
/* TV / Large Displays */
@media (min-width: 1920px) {
  .announcement-grid { grid-template-columns: repeat(4, 1fr); }
  .font-size { scale: 1.2; }
}

/* Desktop */
@media (min-width: 1024px) and (max-width: 1919px) {
  .announcement-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  .announcement-grid { grid-template-columns: repeat(2, 1fr); }
  .sidebar { display: mobile-menu; }
}

/* Mobile */
@media (max-width: 767px) {
  .announcement-grid { grid-template-columns: 1fr; }
  .sidebar { display: mobile-menu; }
  .header { compact-mode; }
}
```

---

## 🎯 SPECIAL FEATURES

### **1. Auto-Refresh (Digital Signage)**
```typescript
useEffect(() => {
  const fetchData = async () => {
    const data = await apiClient.get('/announcements');
    setAnnouncements(data);
  };
  
  fetchData(); // Initial load
  
  const interval = setInterval(fetchData, API_CONFIG.refreshInterval);
  return () => clearInterval(interval);
}, []);
```

### **2. Slideshow Mode**
```typescript
const [isSlideshowMode, setIsSlideshowMode] = useState(false);
const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  if (!isSlideshowMode) return;
  
  const timer = setInterval(() => {
    setCurrentSlide((prev) => 
      (prev + 1) % filteredAnnouncements.length
    );
  }, API_CONFIG.slideshowInterval);
  
  return () => clearInterval(timer);
}, [isSlideshowMode, filteredAnnouncements]);
```

### **3. Image Upload with Preview**
```typescript
const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  
  // Validate
  if (file.size > 5 * 1024 * 1024) {
    alert('File too large (max 5MB)');
    return;
  }
  
  // Preview
  const reader = new FileReader();
  reader.onloadend = () => {
    setImagePreview(reader.result as string);
    setImageFile(file);
  };
  reader.readAsDataURL(file);
};
```

---

This is the **complete, production-ready architectural design** for your Digital Announcement Application! 🚀
