# 🔌 API Integration Guide

Panduan lengkap untuk mengintegrasikan frontend dengan backend API Docker.

## 📍 Base URL

Ganti semua `http://localhost:8000` dengan URL backend Docker Anda.

Recommended: Gunakan environment variable di `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://your-docker-backend:8000/api
```

---

## 🔐 Authentication Endpoints

### **POST /api/auth/login**
Login admin dan dapatkan JWT token.

**Request:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "1",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Invalid credentials"
}
```

**File:** `contexts/AuthContext.tsx` (line 40)

---

## 📢 Public Announcement Endpoints (No Auth)

### **GET /api/announcements**
Dapatkan semua pengumuman untuk public landing page.

**Response (200 OK):**
```json
[
  {
    "id": "1",
    "title": "Pengumuman Libur Semester",
    "excerpt": "Informasi penting mengenai jadwal libur...",
    "content": "<h2>Detail Konten</h2><p>Lorem ipsum...</p>",
    "category": "Penting",
    "author": "Admin Akademik",
    "publishedAt": "2024-12-15T10:00:00Z",
    "isPinned": true,
    "tags": ["libur", "akademik", "semester"],
    "views": 1234,
    "imageUrl": "https://example.com/image.jpg"
  }
]
```

**File:** `app/page.tsx` (line 100)

---

### **GET /api/announcements/:id**
Dapatkan detail satu pengumuman.

**Response (200 OK):**
```json
{
  "id": "1",
  "title": "Pengumuman Libur Semester",
  "excerpt": "Informasi penting...",
  "content": "<h2>Detail</h2><p>Konten lengkap dengan HTML...</p>",
  "category": "Penting",
  "author": "Admin Akademik",
  "publishedAt": "2024-12-15T10:00:00Z",
  "isPinned": true,
  "tags": ["libur", "akademik"],
  "views": 1234
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Announcement not found"
}
```

**File:** `app/announcement/[id]/page.tsx` (line 60)

---

## 🔐 Admin Announcement Endpoints (Auth Required)

**Headers semua request:**
```json
{
  "Authorization": "Bearer YOUR_JWT_TOKEN",
  "Content-Type": "application/json"
}
```

---

### **GET /api/admin/announcements**
Dapatkan semua pengumuman untuk admin panel.

**Response:** Same as public `/api/announcements`

**File:** `app/admin/announcements/page.tsx` (line 17)

---

### **POST /api/admin/announcements**
Buat pengumuman baru.

**Request:**
```json
{
  "title": "Judul Pengumuman Baru",
  "excerpt": "Ringkasan singkat untuk preview di card...",
  "content": "<h2>Konten HTML</h2><p>Paragraf pertama...</p><ul><li>Item 1</li></ul>",
  "category": "Penting",
  "isPinned": true,
  "tags": ["tag1", "tag2", "tag3"]
}
```

**Response (201 Created):**
```json
{
  "id": "new-id-123",
  "title": "Judul Pengumuman Baru",
  "excerpt": "Ringkasan singkat...",
  "content": "<h2>Konten HTML</h2>...",
  "category": "Penting",
  "author": "Admin Name",
  "publishedAt": "2024-12-19T04:30:00Z",
  "isPinned": true,
  "tags": ["tag1", "tag2", "tag3"],
  "views": 0
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": {
    "title": "Title is required",
    "excerpt": "Excerpt is required"
  }
}
```

**File:** `app/admin/announcements/create/page.tsx` (line 27)

---

### **GET /api/admin/announcements/:id**
Dapatkan detail untuk edit form (pre-fill data).

**Response:** Same as public detail endpoint

**File:** `app/admin/announcements/edit/[id]/page.tsx` (line 32)

---

### **PUT /api/admin/announcements/:id**
Update pengumuman yang sudah ada.

**Request:**
```json
{
  "title": "Judul yang Diupdate",
  "excerpt": "Excerpt baru...",
  "content": "<h2>Konten yang sudah diedit</h2>",
  "category": "Akademik",
  "isPinned": false,
  "tags": ["new-tag"]
}
```

**Response (200 OK):** Updated announcement object

**Error Response (404 Not Found):**
```json
{
  "error": "Announcement not found"
}
```

**File:** `app/admin/announcements/edit/[id]/page.tsx` (line 50)

---

### **DELETE /api/admin/announcements/:id**
Hapus pengumuman.

**Response (200 OK):**
```json
{
  "message": "Announcement deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Announcement not found"
}
```

**File:** `app/admin/announcements/page.tsx` (line 65)

---

### **PATCH /api/admin/announcements/:id/pin**
Toggle pin status (pinned/unpinned).

**Response (200 OK):**
```json
{
  "id": "1",
  "isPinned": true,
  ...otherFields
}
```

**File:** `app/admin/announcements/page.tsx` (line 75)

---

### **GET /api/admin/stats**
Dapatkan statistik untuk dashboard.

**Response (200 OK):**
```json
{
  "totalAnnouncements": 12,
  "pinnedAnnouncements": 3,
  "totalViews": 5432,
  "recentViews": 234
}
```

**File:** `app/admin/dashboard/page.tsx` (line 25)

---

## 🔄 Request Flow Examples

### **Login Flow**
```typescript
// 1. User submit login form
const credentials = { email, password };

// 2. Call API
const response = await fetch('http://backend:8000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(credentials)
});

// 3. Get response
const data = await response.json();

// 4. Save to localStorage
localStorage.setItem('token', data.token);
localStorage.setItem('user', JSON.stringify(data.user));

// 5. Redirect to dashboard
router.push('/admin/dashboard');
```

---

### **Create Announcement Flow**
```typescript
// 1. Get form data
const formData = {
  title: "New Announcement",
  excerpt: "Short description",
  content: "<h2>HTML Content</h2>",
  category: "Penting",
  isPinned: true,
  tags: ["tag1", "tag2"]
};

// 2. Get token from localStorage
const token = localStorage.getItem('token');

// 3. Call API
const response = await fetch('http://backend:8000/api/admin/announcements', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(formData)
});

// 4. Handle response
if (response.ok) {
  alert('Success!');
  router.push('/admin/announcements');
} else {
  const error = await response.json();
  alert(error.message);
}
```

---

## 🛠️ Backend Requirements

### CORS Configuration
Backend harus enable CORS untuk Next.js frontend:

```javascript
// Express.js example
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### JWT Token
- Token harus valid minimal 24 jam
- Format: `Bearer <token>`
- Include user info dalam token payload

### Response Format
Semua response harus return JSON dengan structure yang konsisten:

**Success:**
```json
{
  "data": {...},
  "message": "Success"
}
```

**Error:**
```json
{
  "error": "Error message",
  "details": {...}
}
```

---

## ✅ Testing Checklist

### Public Pages
- [ ] Landing page load tanpa error
- [ ] Search berfungsi
- [ ] Filter kategori berfungsi
- [ ] Detail page bisa diakses
- [ ] Share button berfungsi

### Admin Pages
- [ ] Login berhasil dengan credentials yang benar
- [ ] Login gagal dengan credentials salah
- [ ] Redirect ke login jika belum authenticated
- [ ] Dashboard statistics tampil
- [ ] List announcements tampil
- [ ] Create announcement berhasil
- [ ] Edit announcement berhasil
- [ ] Delete announcement berhasil
- [ ] Pin/unpin berfungsi
- [ ] Logout berfungsi

---

## 🐛 Common Issues & Solutions

### Error: "Failed to fetch"
**Cause:** Backend tidak running atau CORS issue
**Solution:** 
1. Pastikan Docker container running
2. Check CORS configuration
3. Verify URL endpoint benar

### Error: "Unauthorized" (401)
**Cause:** Token tidak valid atau expired
**Solution:**
1. Logout dan login ulang
2. Check token di localStorage
3. Verify backend JWT configuration

### Error: "Network request failed"
**Cause:** Backend URL salah
**Solution:**
1. Check `.env.local` file
2. Verify Docker network configuration
3. Try hardcode URL untuk testing

---

## 📞 Support

Jika ada masalah, check:
1. Browser console untuk error messages
2. Network tab di DevTools
3. Backend logs di Docker
4. README.md untuk setup instructions

---

**Happy Coding! 🚀**
