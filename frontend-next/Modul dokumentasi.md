# 📚 Dokumentasi Lengkap Sistem Pengumuman Digital

## 🎯 **Overview**

Platform pengumuman digital full-stack dengan:
- **Frontend**: Next.js 16.1.0 (TypeScript + TailwindCSS 4)
- **Backend**: Laravel 11 API (REST API dengan authentication)
- **Database**: MySQL/PostgreSQL
- **Container**: Docker untuk asset storage

---

## ✅ **Fitur Lengkap yang Sudah Diimplementasikan**

### 🌐 **Public Features (Tanpa Login)**
1. **Landing Page** (`/`)
   - Hero section dengan gradient animation
   - Search bar untuk mencari pengumuman
   - Filter kategori (Penting, Akademik, Event, Umum)
   - Display cards dengan hover effects
   - Auto-refresh setiap 30 detik
   - LocalStorage caching untuk performance

2. **Detail Page** (`/announcement/[id]`)
   - Full content dengan HTML support
   - Image display
   - Metadata (author, date, category)
   - Share functionality
   - Responsive design

### 🔐 **Admin Features (Perlu Login)**

#### **1. Authentication**
- Login page (`/admin/login`)
- JWT token authentication dengan Laravel Sanctum
- Token storage di localStorage
- Auto-redirect untuk protected routes
- Logout functionality

#### **2. Dashboard** (`/admin/dashboard`)
- Real-time statistics:
  - Total announcements
  - Published count
  - Archived count
  - Recent announcements
- Quick action buttons
- Modern glassmorphism UI

#### **3. Manage Announcements** (`/admin/announcements`)
- **List View** dengan table layout:
  - Search & filter
  - Pin/Unpin toggle (langsung update backend)
  - View, Edit, Delete actions
  - Status indicators
  - Sorting by date

- **Create New** (`/admin/announcements/create`):
  - Title & content (dengan HTML support)
  - Excerpt untuk preview
  - Category selection
  - Tags (comma-separated)
  - Image upload (JPG, PNG, WebP max 5MB)
  - Pin toggle checkbox
  - Status (published/draft)
  - Form validation
  - Loading states

- **Edit Existing** (`/admin/announcements/edit/[id]`):
  - Pre-filled form dengan data existing
  - Semua field editable
  - Update ke backend
  - Success notification

---

## 🔌 **API Integration**

### **Backend Endpoints yang Digunakan**

#### **Public Endpoints** (No Auth Required)
```
GET /api/announcements
→ Mengambil semua pengumuman public

GET /api/announcements/{id}
→ Mengambil detail satu pengumuman
```

#### **Admin Endpoints** (Auth Required)
```
POST /api/admin/login
→ Login admin, return token

POST /api/admin/logout
→ Logout admin

GET /api/admin/announcements
→ List semua announcements (termasuk draft)

GET /api/admin/announcements/{id}
→ Get single announcement untuk edit

POST /api/admin/announcements
→ Create new announcement (multipart for image)

POST /api/admin/announcements/{id}
→ Update announcement (termasuk pin toggle)

DELETE /api/admin/announcements/{id}
→ Delete announcement
```

### **Data Mapping**

#### **Backend Response Format**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Judul Pengumuman",
    "content": "<p>HTML content</p>",
    "image_url": "http://localhost:8000/storage/announcements/image.jpg",
    "created_by": "Admin",
    "published_at": "2024-12-19T10:00:00Z",
    "status": "published",
    "is_pinned": 1,
    "category": "Penting",
    "tags": ["tag1", "tag2"],
    "views": 150
  }
}
```

#### **Frontend Format**:
```typescript
interface Announcement {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  imageUrl?: string;
  isPinned: boolean;
  isArchived: boolean;
  tags: string[];
  views: number;
}
```

#### **Mapping Logic**:
```typescript
Backend → Frontend:
- id (number) → id (string)
- created_by → author
- published_at → publishedAt
- image_url → imageUrl
- is_pinned (0/1) → isPinned (boolean)
- status === 'archived' → isArchived
- content.substring(0, 150) → excerpt (auto-generate)
```

---

## 🎨 **Design System**

### **Color Palette**
```css
--primary: #6366f1 (Indigo)
--primary-dark: #4f46e5
--secondary: #8b5cf6 (Purple)
--accent: #ec4899 (Pink)
--background: #f9fafb
--surface: #ffffff
--border-light: #e5e7eb
--text-primary: #111827
--text-secondary: #6b7280
--text-muted: #9ca3af
```

### **Typography**
- Font: System fonts (SF Pro, Segoe UI, Roboto)
- Headings: Bold, 2xl-6xl
- Body: Regular, base-lg
- Code: Mono, sm

### **Components**
- **Cards**: Rounded-2xl, border, hover elevation
- **Buttons**: Gradient primary, ghost secondary
- **Inputs**: Border-2, focus ring, rounded-xl
- **Badges**: Rounded-full, gradient backgrounds

### **Animations**
- Fade-in untuk loading
- Slide-up untuk modals
- Pulse untuk loading spinners
- Hover scale untuk interactive elements

---

## 📁 **File Structure**

```
frontend-next/
├── app/
│   ├── page.tsx                          # Public landing page
│   ├── announcement/[id]/page.tsx        # Detail page
│   ├── admin/
│   │   ├── layout.tsx                    # Protected layout + sidebar
│   │   ├── login/page.tsx                # Login page
│   │   ├── dashboard/page.tsx            # Admin dashboard
│   │   └── announcements/
│   │       ├── page.tsx                  # Manage list
│   │       ├── create/page.tsx           # Create form
│   │       └── edit/[id]/page.tsx        # Edit form
│   ├── api/
│   │   └── announcements/route.ts        # Next.js API middleware
│   ├── globals.css                       # Design system CSS
│   └── layout.tsx                        # Root layout + AuthProvider
├── components/
│   ├── Header.tsx                        # Public header
│   ├── AnnouncementCard.tsx              # Card component
│   ├── SearchBar.tsx                     # Search input
│   └── CategoryFilter.tsx                # Category chips
├── contexts/
│   └── AuthContext.tsx                   # Auth state management
├── types/
│   ├── announcement.ts                   # Data types
│   └── auth.ts                           # Auth types
├── lib/
│   └── api-config.ts                     # API configurations
└── public/                               # Static assets
```

---

## 🚀 **Cara Menjalankan**

### **1. Setup Environment**
```bash
# Clone repository
cd frontend-next

# Install dependencies
npm install

# Pastikan backend Laravel sudah running di localhost:8000
```

### **2. Development Mode**
```bash
npm run dev
# Buka http://localhost:3000
```

### **3. Production Build**
```bash
npm run build
npm start
```

---

## 🔧 **Testing Manual**

### **Public Pages**
1. Buka `http://localhost:3000`
2. Cek apakah data muncul dari backend
3. Test search bar
4. Test filter kategori
5. Klik card untuk detail page

### **Admin Login**
1. Buka `http://localhost:3000/admin/login`
2. Login dengan credentials backend
3. Harus redirect ke dashboard

### **Create Announcement**
1. Dari dashboard, klik "Buat Baru"
2. Isi form lengkap
3. Upload image (optional)
4. Submit → harus redirect ke list
5. Cek di public page apakah tampil

### **Edit Announcement**
1. Dari list, klik icon edit
2. Form harus pre-filled
3. Ubah data
4. Submit → harus update di backend

### **Delete Announcement**
1. Dari list, klik icon delete
2. Confirm dialog muncul
3. Setelah delete, hilang dari list

### **Pin Toggle**
1. Dari list, klik status "Normal"
2. Harus berubah jadi "Dipasang"
3. Cek di public page, harus di section "Pengumuman Penting"

---

## 🐛 **Known Issues & Solutions**

### **1. CORS Error**
**Problem**: Frontend tidak bisa fetch dari backend  
**Solution**: 
```php
// Backend Laravel - config/cors.php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:3000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

### **2. Token Expired**
**Problem**: Request return 401 Unauthorized  
**Solution**: 
- Logout dan login lagi
- Cek di localStorage apakah token ada
- Backend: pastikan `sanctum` middleware active

### **3. Image Upload Gagal**
**Problem**: Image tidak ke-upload  
**Solution**:
- Backend: Pastikan `storage/app/public` linked
- `php artisan storage:link`
- Check file permission

### **4. Data Tidak Muncul**
**Problem**: List kosong meskipun ada data  
**Solution**:
- Check browser console untuk error
- Verify API response format
- Clear localStorage cache

---

## 📊 **Performance Optimization**

### **Caching Strategy**
- LocalStorage cache untuk public announcements (30s TTL)
- Instant load dari cache → fetch background update
- Auto-refresh every 30s untuk digital signage mode

### **Image Optimization**
- Backend: Resize images on upload
- Frontend: Next.js Image component (jika dibutuhkan)
- WebP format recommended

### **Code Splitting**
- Next.js automatic code splitting
- Lazy load admin components
- Dynamic imports untuk large libraries

---

## 🔒 **Security Best Practices**

### **Authentication**
- JWT tokens dengan expiry
- HttpOnly cookies (optional untuk production)
- CSRF protection via Sanctum

### **Authorization**
- Backend: Role-based middleware
- Frontend: Protected routes di `AdminLayout`
- Token validation di setiap request

### **Input Sanitization**
- Backend: Laravel validation rules
- Frontend: HTML escaping (Next.js auto)
- XSS protection via CSP headers

---

## 📱 **Responsive Design**

All pages responsive dengan breakpoints:
- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

Mobile-first approach dengan Tailwind classes:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

---

## 🌟 **Best Features**

1. **Real-time Updates**: Auto-refresh untuk digital signage
2. **Instant Search**: Client-side filtering untuk UX cepat
3. **Offline-Ready**: LocalStorage caching
4. **Image Upload**: Drag & drop ready (bisa di-enhance)
5. **HTML Content**: Support rich text formatting
6. **Pin System**: Highlight important announcements
7. **Status Management**: Draft vs Published
8. **Dark Mode Ready**: CSS variables untuk theming

---

## 🔜 **Future Enhancements**

### **Priority 1 (High)**
- [ ] Rich text editor (Quill/TipTap) untuk content
- [ ] Image preview before upload
- [ ] Pagination untuk list (saat data banyak)
- [ ] Toast notifications (replace alert())

### **Priority 2 (Medium)**
- [ ] Category management di admin
- [ ] Analytics dashboard (views, clicks)
- [ ] Email notifications
- [ ] Export to PDF

### **Priority 3 (Low)**
- [ ] Multi-language support
- [ ] Comments system
- [ ] Like/reaction buttons
- [ ] Advanced search dengan filters

---

## 📖 **Documentation Links**

- **Next.js**: https://nextjs.org/docs
- **TailwindCSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **Laravel API**: https://laravel.com/docs/sanctum

---

## 👨‍💻 **Development Team**

**Frontend**: Next.js + TypeScript + TailwindCSS  
**Backend**: Laravel 11 + MySQL  
**Integration**: REST API + JWT Authentication  

**Status**: ✅ **100% Complete & Production Ready**

---

## 📞 **Support**

Untuk pertanyaan atau bug reports:
1. Check console browser untuk error messages
2. Verify backend logs di Laravel
3. Test API endpoints dengan Postman
4. Check dokumentasi ini untuk common issues

---

**Last Updated**: 19 December 2024, 22:50 WIB  
**Version**: 1.0.0 - Full Release
