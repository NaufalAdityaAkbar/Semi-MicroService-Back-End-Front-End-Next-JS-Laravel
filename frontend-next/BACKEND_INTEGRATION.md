# 🔗 Backend Integration Guide - Laravel API

## 📋 **Summary**

Frontend Next.js sudah di-update untuk terhubung dengan Laravel backend sesuai dokumentasi API yang Anda berikan.

---

## ✅ **Changes Made**

### **1. API Configuration (`lib/api-config.ts`)**
- ✅ Updated asset URL ke MinIO server: `http://localhost:9000/assets`
- ✅ Added TypeScript interfaces untuk Laravel response format
- ✅ Added `ApiResponse<T>`, `BackendAnnouncement`, `BackendUser`, `LoginResponse`

### **2. Authentication (`contexts/AuthContext.tsx`)**
- ✅ Updated endpoint dari `/auth/login` ke `/admin/login`
- ✅ Handle Laravel response format: `{ success, message, data }`
- ✅ Extract `user` dan `token` dari `data` object

---

## 🌐 **API Endpoints Ready to Use**

### **Authentication**

#### Login
```typescript
POST /admin/login
Body: { email, password }
Response: {
  success: true,
  message: "Login berhasil",
  data: {
    user: { id, name, email },
    token: "1|abc...",
    token_type: "Bearer"
  }
}
```

**Frontend Implementation**: `contexts/AuthContext.tsx` ✅

#### Logout
```typescript
POST /admin/logout
Headers: { Authorization: "Bearer {token}" }
```

**Need to implement** in logout function

---

### **Public Announcements** (No Auth)

#### Get All Published
```typescript
GET /announcements
Response: {
  success: true,
  message: "Pengumuman berhasil diambil",
  data: [
    {
      id: 1,
      title: "...",
      content: "...",
      image_url: "http://localhost:9000/assets/announcements/image.jpg",
      published_at: "19 December 2025 10:00",
      created_by: "Admin"
    }
  ]
}
```

**Example Usage**:
```typescript
// app/page.tsx
const fetchAnnouncements = async () => {
  const response = await fetch('http://localhost:8000/api/announcements');
  const result = await response.json();
  
  if (result.success) {
    setAnnouncements(result.data);
  }
};
```

#### Get Single Announcement
```typescript
GET /announcements/{id}
```

---

### **Admin Announcements** (Auth Required)

#### Get All (Admin)
```typescript
GET /admin/announcements
Headers: { Authorization: "Bearer {token}" }
```

#### Create
```typescript
POST /admin/announcements
Headers: { Authorization: "Bearer {token}" }
Content-Type: multipart/form-data

FormData:
{
  title: string,
  content: string,
  status: "draft" | "published",
  image: File (optional)
}
```

**Example Usage**:
```typescript
const createAnnouncement = async (formData: FormData) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:8000/api/admin/announcements', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData // Don't set Content-Type, browser will set it
  });
  
  const result = await response.json();
  return result;
};
```

#### Update
```typescript
POST /admin/announcements/{id}  // Note: POST not PUT for multipart
Headers: { Authorization: "Bearer {token}" }

FormData:
{
  title: string (optional),
  content: string (optional),
  status: string (optional),
  image: File (optional),
  remove_image: boolean (optional)
}
```

#### Delete
```typescript
DELETE /admin/announcements/{id}
Headers: { Authorization: "Bearer {token}" }
```

---

## 🔑 **Test Credentials**

```
Email: admin@pengumuman.com
Password: admin123
```

---

## 📂 **Files to Update for Full Integration**

### **1. Homepage (`app/page.tsx`)** - Need to Update

**Current**: Uses mock data  
**Need**: Fetch from `/announcements`

```typescript
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/announcements');
      const result = await response.json();
      
      if (result.success) {
        // Map backend data to frontend format
        const mappedData = result.data.map((item: any) => ({
          id: item.id.toString(),
          title: item.title,
          content: item.content,
          excerpt: item.content.substring(0, 150) + '...', // Generate excerpt
          category: 'Umum', // Backend doesn't have category
          author: item.created_by,
          publishedAt: item.published_at,
          imageUrl: item.image_url || '/placeholder.jpg',
          isPinned: false, // Backend uses status instead
          isArchived: item.status === 'archived',
          tags: [],
          views: 0,
        }));
        
        setAnnouncements(mappedData);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };
  
  fetchData();
  
  // Auto-refresh every 30 seconds
  const interval = setInterval(fetchData, 30000);
  return () => clearInterval(interval);
}, []);
```

---

### **2. Detail Page (`app/announcement/[id]/page.tsx`)** - Need to Update

```typescript
useEffect(() => {
  const fetchAnnouncement = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/announcements/${params.id}`);
      const result = await response.json();
      
      if (result.success) {
        setAnnouncement({
          id: result.data.id.toString(),
          title: result.data.title,
          content: result.data.content,
          imageUrl: result.data.image_url,
          // ... map other fields
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  fetchAnnouncement();
}, [params.id]);
```

---

### **3. Admin - Manage Announcements (`app/admin/announcements/page.tsx`)**

```typescript
useEffect(() => {
  const fetchAnnouncements = async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch('http://localhost:8000/api/admin/announcements', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    });
    
    const result = await response.json();
    
    if (result.success) {
      setAnnouncements(result.data);
    }
  };
  
  fetchAnnouncements();
}, []);
```

---

### **4. Admin - Create Form (`app/admin/announcements/create/page.tsx`)**

```typescript
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setIsLoading(true);
  
  const formData = new FormData();
  formData.append('title', title);
  formData.append('content', content);
  formData.append('status', status); // 'draft' or 'published'
  
  if (imageFile) {
    formData.append('image', imageFile);
  }
  
  try {
    const token = localStorage.getItem('token');
    
    const response = await fetch('http://localhost:8000/api/admin/announcements', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        // Don't set Content-Type for FormData!
      },
      body: formData
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('Pengumuman berhasil dibuat!');
      router.push('/admin/announcements');
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Gagal membuat pengumuman');
  } finally {
    setIsLoading(false);
  }
};
```

---

### **5. Admin - Edit Form (`app/admin/announcements/edit/[id]/page.tsx`)**

**Fetch existing data**:
```typescript
useEffect(() => {
  const fetchAnnouncement = async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(
      `http://localhost:8000/api/admin/announcements/${params.id}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    
    const result = await response.json();
    
    if (result.success) {
      setFormData({
        title: result.data.title,
        content: result.data.content,
        status: result.data.status,
        // ...
      });
    }
  };
  
  fetchAnnouncement();
}, [params.id]);
```

**Update submission**:
```typescript
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  
  const formData = new FormData();
  if (title) formData.append('title', title);
  if (content) formData.append('content', content);
  if (status) formData.append('status', status);
  if (newImage) formData.append('image', newImage);
  
  const token = localStorage.getItem('token');
  
  const response = await fetch(
    `http://localhost:8000/api/admin/announcements/${params.id}`,
    {
      method: 'POST', // POST not PUT for multipart
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    }
  );
  
  const result = await response.json();
  
  if (result.success) {
    alert('Berhasil diupdate!');
    router.push('/admin/announcements');
  }
};
```

---

### **6. Delete Function**

```typescript
const handleDelete = async (id: number) => {
  if (!confirm('Yakin ingin menghapus?')) return;
  
  const token = localStorage.getItem('token');
  
  const response = await fetch(
    `http://localhost:8000/api/admin/announcements/${id}`,
    {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );
  
  const result = await response.json();
  
  if (result.success) {
    // Remove from list
    setAnnouncements(announcements.filter(a => a.id !== id));
    alert('Berhasil dihapus!');
  }
};
```

---

## 🖼️ **Displaying Images**

Backend returns `image_url` sudah dalam format full URL:

```typescript
// In component
<img 
  src={announcement.image_url || '/placeholder.jpg'} 
  alt={announcement.title}
/>

// Example URL:
// http://localhost:9000/assets/announcements/1734590400_image.jpg
```

---

## 🔄 **Logout Implementation**

Update logout function di `AuthContext.tsx`:

```typescript
const logout = async () => {
  try {
    const token = localStorage.getItem('token');
    
    await fetch('http://localhost:8000/api/admin/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/admin/login');
  }
};
```

---

## 🚀 **Quick Start Testing**

1. **Make sure backend is running**:
   ```bash
   # Backend Laravel
   docker-compose up -d
   
   # Should be accessible at:
   # - API: http://localhost:8000
   # - Assets: http://localhost:9000
   ```

2. **Run frontend**:
   ```bash
   npm run dev
   ```

3. **Test login**:
   - Go to http://localhost:3000/admin/login
   - Email: `admin@pengumuman.com`
   - Password: `admin123`

4.  **Test public page**:
   - Go to http://localhost:3000
   - Should fetch and display published announcements

---

## 📝 **TODO: Remaining Integration Tasks**

- [ ] Update `app/page.tsx` to fetch from `/announcements`
- [ ] Update `app/announcement/[id]/page.tsx` for detail
- [ ] Update `app/admin/announcements/page.tsx` for admin list
- [ ] Update `app/admin/announcements/create/page.tsx` for create
- [ ] Update `app/admin/announcements/edit/[id]/page.tsx` for edit
- [ ] Implement delete functionality
- [ ] Update logout to call `/admin/logout`
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test image upload dan display

---

## 🐛 **Common Issues & Solutions**

### CORS Error
**Solution**: Backend Laravel sudah setup CORS. Make sure backend running.

### 401 Unauthorized
**Cause**: Token expired atau invalid  
**Solution**: Logout dan login ulang

### Image tidak tampil  
**Cause**: MinIO container belum running  
**Solution**: `docker-compose up -d` dan pastikan port 9000 accessible

### multipart/form-data error
**Solution**: Jangan set `Content-Type` header manual, biarkan browser yang set

---

**Contact**: Check `Modul dokumentasi.md` untuk detail lengkap API backend!
