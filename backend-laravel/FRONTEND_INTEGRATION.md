# 🔌 API Integration Guide - Frontend

## 📍 Base URL

```
Development: http://localhost:8000/api
Production: https://your-domain.com/api
```

---

## 🔐 Authentication

### Login Admin

**Endpoint:** `POST /admin/login`

**Request:**
```javascript
{
  "email": "admin@pengumuman.com",
  "password": "admin123"
}
```

**Response:**
```javascript
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin Pengumuman",
      "email": "admin@pengumuman.com"
    },
    "token": "1|abc123xyz...",
    "token_type": "Bearer"
  }
}
```

**Axios Example:**
```javascript
import axios from 'axios';

const login = async (email, password) => {
  try {
    const response = await axios.post('/admin/login', {
      email,
      password
    });
    
    // Save token
    localStorage.setItem('token', response.data.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user));
    
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
```

### Logout

**Endpoint:** `POST /admin/logout`

**Headers:** `Authorization: Bearer {token}`

**Axios Example:**
```javascript
const logout = async () => {
  const token = localStorage.getItem('token');
  
  await axios.post('/admin/logout', {}, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
```

### Get Current User

**Endpoint:** `GET /admin/me`

**Headers:** `Authorization: Bearer {token}`

---

## 📢 Public Announcements (No Auth Required)

### Get All Published Announcements

**Endpoint:** `GET /announcements`

**Response:**
```javascript
{
  "success": true,
  "message": "Pengumuman berhasil diambil",
  "data": [
    {
      "id": 1,
      "title": "Pengumuman Libur Nasional",
      "content": "Dengan hormat kami sampaikan bahwa...",
      "image_url": "http://localhost:9000/assets/announcements/image.jpg",
      "published_at": "19 December 2025 10:00",
      "created_by": "Admin Pengumuman"
    }
  ]
}
```

**Fetch Example:**
```javascript
const getAnnouncements = async () => {
  const response = await fetch('http://localhost:8000/api/announcements');
  const data = await response.json();
  return data.data; // Array of announcements
};
```

**React Hook Example:**
```javascript
import { useState, useEffect } from 'react';

const useAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/announcements')
      .then(res => res.json())
      .then(data => {
        setAnnouncements(data.data);
        setLoading(false);
      });
  }, []);

  return { announcements, loading };
};
```

### Get Single Announcement

**Endpoint:** `GET /announcements/{id}`

**Response:**
```javascript
{
  "success": true,
  "message": "Detail pengumuman berhasil diambil",
  "data": {
    "id": 1,
    "title": "Pengumuman Libur Nasional",
    "content": "Full content here...",
    "image_url": "http://localhost:9000/assets/announcements/image.jpg",
    "published_at": "19 December 2025 10:00",
    "created_by": "Admin Pengumuman"
  }
}
```

---

## 🔒 Admin Announcements (Auth Required)

### Get All Announcements (Admin)

**Endpoint:** `GET /admin/announcements`

**Headers:** `Authorization: Bearer {token}`

**Response:**
```javascript
{
  "success": true,
  "message": "Semua pengumuman berhasil diambil",
  "data": [
    {
      "id": 1,
      "title": "Pengumuman Penting",
      "content": "Ini adalah isi pengumuman penting...",
      "image_url": "http://localhost:9000/assets/announcements/image.jpg",
      "status": "published", // draft, published, archived
      "published_at": "19 December 2025 10:00",
      "created_by": "Admin Pengumuman",
      "created_at": "19 December 2025 09:00"
    }
  ]
}
```

### Get Single Announcement (Admin)

**Endpoint:** `GET /admin/announcements/{id}`

**Headers:** `Authorization: Bearer {token}`

### Create Announcement

**Endpoint:** `POST /admin/announcements`

**Headers:** `Authorization: Bearer {token}`

**Content-Type:** `multipart/form-data` (for image upload)

**Form Data:**
```javascript
{
  title: "Judul Pengumuman",
  content: "Isi pengumuman lengkap...",
  status: "published", // or "draft"
  image: File // Optional image file
}
```

**Axios Example:**
```javascript
const createAnnouncement = async (data) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  
  formData.append('title', data.title);
  formData.append('content', data.content);
  formData.append('status', data.status);
  
  if (data.image) {
    formData.append('image', data.image);
  }
  
  const response = await axios.post('/admin/announcements', formData, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  
  return response.data;
};
```

**React Form Example:**
```javascript
const [formData, setFormData] = useState({
  title: '',
  content: '',
  status: 'draft',
  image: null
});

const handleSubmit = async (e) => {
  e.preventDefault();
  
  const data = new FormData();
  data.append('title', formData.title);
  data.append('content', formData.content);
  data.append('status', formData.status);
  
  if (formData.image) {
    data.append('image', formData.image);
  }
  
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:8000/api/admin/announcements', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: data
  });
  
  const result = await response.json();
  console.log(result);
};
```

### Update Announcement

**Endpoint:** `POST /admin/announcements/{id}`

**Headers:** `Authorization: Bearer {token}`

**Content-Type:** `multipart/form-data`

**Note:** Use POST (not PUT) because of multipart/form-data

**Form Data:**
```javascript
{
  title: "Updated title", // Optional
  content: "Updated content", // Optional
  status: "published", // Optional: draft, published, archived
  image: File, // Optional: new image
  remove_image: true // Optional: set true to remove existing image
}
```

**Axios Example:**
```javascript
const updateAnnouncement = async (id, data) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  
  if (data.title) formData.append('title', data.title);
  if (data.content) formData.append('content', data.content);
  if (data.status) formData.append('status', data.status);
  if (data.image) formData.append('image', data.image);
  if (data.remove_image) formData.append('remove_image', 'true');
  
  const response = await axios.post(`/admin/announcements/${id}`, formData, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  
  return response.data;
};
```

### Delete Announcement

**Endpoint:** `DELETE /admin/announcements/{id}`

**Headers:** `Authorization: Bearer {token}`

**Axios Example:**
```javascript
const deleteAnnouncement = async (id) => {
  const token = localStorage.getItem('token');
  
  const response = await axios.delete(`/admin/announcements/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return response.data;
};
```

---

## 📦 TypeScript Interfaces

```typescript
// User Interface
export interface User {
  id: number;
  name: string;
  email: string;
}

// Announcement Interface
export interface Announcement {
  id: number;
  title: string;
  content: string;
  image_url: string | null;
  status?: 'draft' | 'published' | 'archived';
  published_at: string;
  created_by: string;
  created_at?: string;
  updated_at?: string;
}

// API Response Interface
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Login Response
export interface LoginResponse {
  user: User;
  token: string;
  token_type: string;
}

// Error Response
export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
```

---

## 🔧 Axios Configuration

**Create axios instance:**

```javascript
// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## 📝 API Service Example

```javascript
// src/services/announcementService.js
import api from '../api/axios';

export const announcementService = {
  // Public
  getAll: () => api.get('/announcements'),
  getById: (id) => api.get(`/announcements/${id}`),
  
  // Admin
  getAllAdmin: () => api.get('/admin/announcements'),
  getByIdAdmin: (id) => api.get(`/admin/announcements/${id}`),
  
  create: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    
    return api.post('/admin/announcements', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  update: (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    
    return api.post(`/admin/announcements/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  delete: (id) => api.delete(`/admin/announcements/${id}`)
};

export const authService = {
  login: (email, password) => api.post('/admin/login', { email, password }),
  logout: () => api.post('/admin/logout'),
  me: () => api.get('/admin/me')
};
```

---

## 🎯 React Context Example

```javascript
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/announcementService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      authService.me()
        .then(res => {
          setUser(res.data.data);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    const { token: newToken, user: newUser } = response.data.data;
    
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
    
    return response.data;
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

---

## 🌐 CORS Configuration

**Backend sudah configured. Frontend perlu:**

```javascript
// .env file
VITE_API_URL=http://localhost:8000/api
VITE_ASSET_URL=http://localhost:9000/assets
```

---

## ✅ Complete Example - Landing Page

```javascript
// src/pages/LandingPage.jsx
import { useState, useEffect } from 'react';
import { announcementService } from '../services/announcementService';

const LandingPage = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    announcementService.getAll()
      .then(res => {
        setAnnouncements(res.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container">
      <h1>Pengumuman Digital</h1>
      
      {announcements.map(announcement => (
        <div key={announcement.id} className="announcement-card">
          {announcement.image_url && (
            <img src={announcement.image_url} alt={announcement.title} />
          )}
          <h2>{announcement.title}</h2>
          <p>{announcement.content}</p>
          <small>
            Dibuat oleh: {announcement.created_by} | 
            Dipublikasi: {announcement.published_at}
          </small>
        </div>
      ))}
    </div>
  );
};

export default LandingPage;
```

---

## 🔑 Admin Credentials

```
Email: admin@pengumuman.com
Password: admin123
```

---

## 📊 Error Handling

```javascript
try {
  const response = await announcementService.create(data);
  console.log('Success:', response.data);
} catch (error) {
  if (error.response) {
    // Server responded with error
    const { message, errors } = error.response.data;
    console.error('Error:', message);
    
    // Validation errors
    if (errors) {
      Object.keys(errors).forEach(field => {
        console.error(`${field}: ${errors[field].join(', ')}`);
      });
    }
  } else {
    // Network error
    console.error('Network error:', error.message);
  }
}
```

---

**API Base URL:** `http://localhost:8000/api`  
**Asset Server:** `http://localhost:9000/assets`  
**Documentation:** `API_PENGUMUMAN.md`
