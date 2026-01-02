# 📢 Pengumuman Digital - Full Stack App

Platform pengumuman digital yang modern dengan **Frontend Next.js** dan **Backend API (Docker)**

## ✨ Fitur Lengkap

### 🌐 **Public Pages (Tanpa Login)**
- **Landing Page** - Hero section, search, filter kategori
- **Detail Pengumuman** - Konten lengkap dengan share & bookmark
- **Responsive Design** - Mobile-first dengan dark mode support
- **Real-time Stats** - Total pengumuman, views, dll

### 🔐 **Admin Panel (Perlu Login)**
- **Login System** - JWT authentication dengan localStorage
- **Protected Routes** - Otomatis redirect jika belum login
- **Dashboard** - Statistics dan quick actions
- **CRUD Pengumuman** - Create, Read, Update, Delete
- **Pin/Unpin** - Pasang pengumuman di atas
- **Rich Text Editor** - Support HTML formatting
- **Search & Filter** - Cari pengumuman dengan mudah

## 🎨 Design Features

- **Glassmorphism Effect** pada header
- **Gradient Backgrounds** dengan animasi
- **Smooth Animations** (fade-in, slide-in, hover effects)
- **Card Hover Elevations** untuk UX yang lebih baik
- **Custom Scrollbar** untuk konsistensi
- **Premium Color Palette** (Indigo, Purple, Pink gradients)

## 🛠️ Tech Stack

- **Frontend**: Next.js 16.1.0 (App Router)
- **Styling**: TailwindCSS 4 + Custom CSS
- **Language**: TypeScript
- **State Management**: React Context (Auth)
- **Icons**: Inline SVG (Heroicons style)

## 📁 Struktur Project

```
frontend-next/
├── app/
│   ├── page.tsx                      # 🌐 Public Landing Page
│   ├── announcement/[id]/page.tsx    # 🌐 Public Detail Page
│   ├── admin/
│   │   ├── layout.tsx                # Protected Layout dengan Sidebar
│   │   ├── login/page.tsx            # 🔐 Admin Login
│   │   ├── dashboard/page.tsx        # 🔐 Admin Dashboard
│   │   └── announcements/
│   │       ├── page.tsx              # 🔐 Manage Announcements
│   │       ├── create/page.tsx       # 🔐 Create Form
│   │       └── edit/[id]/page.tsx    # 🔐 Edit Form
│   ├── globals.css                   # Design System
│   └── layout.tsx                    # Root Layout + AuthProvider
├── components/
│   ├── Header.tsx                    # Public Header
│   ├── AnnouncementCard.tsx          # Card Component
│   ├── SearchBar.tsx                 # Search Component
│   └── CategoryFilter.tsx            # Filter Component
├── contexts/
│   └── AuthContext.tsx               # Authentication Provider
├── types/
│   ├── announcement.ts               # Data Types
│   └── auth.ts                       # Auth Types
└── public/                           # Static Assets
```

## 🚀 Cara Menjalankan

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Jalankan Development Server**
```bash
npm run dev
```

### 3. **Buka Browser**
```
http://localhost:3000
```

## 🔗 Integrasi Backend API (Docker)

### **API Endpoints yang Dibutuhkan:**

#### **1. Authentication**
```typescript
// POST /api/auth/login
Request: {
  "email": "admin@example.com",
  "password": "password123"
}

Response: {
  "user": {
    "id": "1",
    "name": "Admin",
    "email": "admin@example.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### **2. Public Announcements (No Auth Required)**
```typescript
// GET /api/announcements
Response: Announcement[]

// GET /api/announcements/:id
Response: Announcement
```

#### **3. Admin Announcements (Auth Required)**
```typescript
// GET /api/admin/announcements
Headers: { "Authorization": "Bearer TOKEN" }
Response: Announcement[]

// POST /api/admin/announcements
Headers: {
  "Authorization": "Bearer TOKEN",
  "Content-Type": "application/json"
}
Request: {
  "title": "Judul Pengumuman",
  "excerpt": "Ringkasan singkat...",
  "content": "<h2>Konten HTML</h2><p>...</p>",
  "category": "Penting",
  "isPinned": true,
  "tags": ["tag1", "tag2"]
}
Response: Announcement

// PUT /api/admin/announcements/:id
Headers: { "Authorization": "Bearer TOKEN" }
Request: Same as POST
Response: Announcement

// DELETE /api/admin/announcements/:id
Headers: { "Authorization": "Bearer TOKEN" }
Response: { "message": "Success" }

// PATCH /api/admin/announcements/:id/pin
Headers: { "Authorization": "Bearer TOKEN" }
Response: Announcement

// GET /api/admin/stats
Headers: { "Authorization": "Bearer TOKEN" }
Response: {
  "totalAnnouncements": 12,
  "pinnedAnnouncements": 3,
  "totalViews": 5432,
  "recentViews": 234
}
```

### **Format Data Announcement:**
```typescript
interface Announcement {
  id: string;
  title: string;
  content: string;          // HTML content
  excerpt: string;
  category: string;         // "Penting" | "Akademik" | "Event" | "Umum"
  author: string;
  publishedAt: string;      // ISO 8601 format
  imageUrl?: string;        // Optional
  isPinned: boolean;
  tags: string[];
  views: number;
}
```

### **Konfigurasi API Endpoint**

Edit file-file berikut dan ganti `http://localhost:8000` dengan URL backend Docker Anda:

1. **contexts/AuthContext.tsx** (line ~40)
2. **app/page.tsx** (line ~100 - uncomment)
3. **app/announcement/[id]/page.tsx** (line ~60 - uncomment)
4. **app/admin/dashboard/page.tsx** (line ~25 - uncomment)
5. **app/admin/announcements/page.tsx** (line ~17 - uncomment)
6. **app/admin/announcements/create/page.tsx** (line ~27)
7. **app/admin/announcements/edit/[id]/page.tsx** (line ~32)

## 🔐 Authentication Flow

### 1. **Login**
- User masuk di `/admin/login`
- Kirim credentials ke `/api/auth/login`
- Simpan token & user data ke localStorage
- Redirect ke `/admin/dashboard`

### 2. **Protected Routes**
- Setiap halaman di `/admin/*` (except `/admin/login`) dilindungi
- `AdminLayout` cek authentication status
- Jika belum login → redirect ke `/admin/login`
- Jika sudah login → tampilkan content dengan sidebar

### 3. **Logout**
- Klik button logout di sidebar
- Hapus token & user dari localStorage
- Redirect ke `/admin/login`

## 📊 Mock Data vs Real API

Saat ini app menggunakan **mock data** untuk demo. Untuk menghubungkan ke backend:

1. Uncomment fetch calls di setiap page
2. Ganti URL dengan endpoint backend Docker Anda
3. Pastikan backend mengembalikan format data yang sesuai
4. Comment/hapus mock data

## 🎯 Next Steps Development

- [x] Public landing page
- [x] Admin authentication
- [x] Protected admin routes
- [x] CRUD announcements
- [x] Search & filter
- [x] Pin/unpin feature
- [ ] Koneksi ke backend API Docker
- [ ] Image upload untuk pengumuman
- [ ] Rich text editor (Quill/TipTap)
- [ ] Pagination
- [ ] Real-time notifications
- [ ] Email notifications
- [ ] Analytics dashboard

## 🐛 Debugging Tips

### API Call Gagal?
Check:
1. Backend Docker sudah running
2. CORS enabled di backend
3. URL endpoint benar
4. Token valid (check localStorage)

### Login Tidak Berfungsi?
Check:
1. Console browser untuk error messages
2. Network tab untuk request/response
3. Backend return format sesuai `AuthResponse`

### Protected Route Redirect Loop?
Check:
1. Token tersimpan di localStorage
2. `isAuthenticated` check di `AdminLayout`

## 📝 Environment Variables

Buat file `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Lalu gunakan di code:
```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL;
fetch(`${API_URL}/announcements`);
```

## 🤝 Kontribusi

Untuk development:
1. Run `npm run dev` untuk local development
2. Edit files di `app/`, `components/`, `contexts/`
3. Test di browser
4. Build dengan `npm run build` untuk production

---

**Built with ❤️ using Next.js, TypeScript & TailwindCSS**

> 💡 **Tip**: Pastikan backend API sudah running dan endpoint sesuai sebelum menghubungkan!
