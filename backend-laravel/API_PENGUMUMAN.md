# 📢 Pengumuman Digital API Documentation

## 🎯 Overview

API untuk sistem pengumuman digital dengan fitur:
- ✅ Login Admin menggunakan Laravel Sanctum
- ✅ CRUD Pengumuman untuk Admin
- ✅ Public API untuk Landing Page (tanpa login)
- ✅ Integrasi dengan Asset Container untuk gambar

---

## 🔐 Authentication

### Login Admin

**Endpoint:** `POST /api/admin/login`

**Request Body:**
```json
{
    "email": "admin@pengumum an.com",
    "password": "admin123"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Login berhasil",
    "data": {
        "user": {
            "id": 1,
            "name": "Admin Pengumuman",
            "email": "admin@pengumuman.com"
        },
        "token": "1|abc123...",
        "token_type": "Bearer"
    }
}
```

**PowerShell Example:**
```powershell
$body = @{
    email = "admin@pengumuman.com"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:8000/api/admin/login" -Method POST -Body $body -ContentType "application/json"

# Save token
$token = $response.data.token
Write-Host "Token: $token" -ForegroundColor Green
```

### Logout

**Endpoint:** `POST /api/admin/logout`  
**Auth:** Required (Bearer token)

**Headers:**
```
Authorization: Bearer {token}
```

**PowerShell Example:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/logout" -Method POST -Headers $headers
```

### Get Current User

**Endpoint:** `GET /api/admin/me`  
**Auth:** Required

---

## 📢 Public Announcements API (Untuk Landing Page)

### Get All Published Announcements

**Endpoint:** `GET /api/announcements`  
**Auth:** None (Public)

**Response:**
```json
{
    "success": true,
    "message": "Pengumuman berhasil diambil",
    "data": [
        {
            "id": 1,
            "title": "Pengumuman Libur Nasional",
            "content": "Dengan hormat kami sampaikan...",
            "image_url": "http://localhost:9000/assets/announcements/1734590400_image.jpg",
            "published_at": "19 December 2025 10:00",
            "created_by": "Admin Pengumuman"
        }
    ]
}
```

**PowerShell Example:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/announcements"
```

### Get Single Announcement

**Endpoint:** `GET /api/announcements/{id}`  
**Auth:** None (Public)

**PowerShell Example:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/announcements/1"
```

---

## 🔒 Admin Announcements API

### Get All Announcements (Admin)

**Endpoint:** `GET /api/admin/announcements`  
**Auth:** Required

Includes drafts and all statuses.

**PowerShell Example:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements" -Headers $headers
```

### Get Single Announcement (Admin)

**Endpoint:** `GET /api/admin/announcements/{id}`  
**Auth:** Required

### Create New Announcement

**Endpoint:** `POST /api/admin/announcements`  
**Auth:** Required

**Form Data:**
- `title` (required) - Judul pengumuman
- `content` (required) - Isi pengumuman
- `status` (required) - `draft` atau `published`
- `image` (optional) - File gambar (JPEG, PNG, GIF, WebP, max 5MB)

**PowerShell Example WITHOUT Image:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

$body = @{
    title = "Pengumuman Penting"
    content = "Ini adalah isi pengumuman penting yang perlu diketahui semua orang."
    status = "published"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements" `
    -Method POST `
    -Headers $headers `
    -Body $body `
    -ContentType "application/json"
```

**PowerShell Example WITH Image:**
```powershell
# First, create or use existing image
$imagePath = "C:\path\to\image.jpg"

if (Test-Path $imagePath) {
    $headers = @{
        Authorization = "Bearer $token"
    }
    
    $form = @{
        title = "Pengumuman dengan Gambar"
        content = "Ini pengumuman lengkap dengan gambar ilustrasi."
        status = "published"
        image = Get-Item $imagePath
    }
    
    Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements" `
        -Method POST `
        -Headers $headers `
        -Form $form
}
```

### Update Announcement

**Endpoint:** `POST /api/admin/announcements/{id}`  
**Auth:** Required

**Note:** Gunakan POST (bukan PUT) karena support multipart/form-data untuk upload image.

**Form Data:**
- `title` (optional)
- `content` (optional)
- `status` (optional) - `draft`, `published`, `archived`
- `image` (optional) - File gambar baru
- `remove_image` (optional) - `true` untuk hapus gambar

**PowerShell Example - Update Text Only:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

$body = @{
    title = "Judul Diupdate"
    content = "Konten diupdate"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements/1" `
    -Method POST `
    -Headers $headers `
    -Body $body `
    -ContentType "application/json"
```

**PowerShell Example - Update with New Image:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

$form = @{
    title = "Judul Baru"
    image = Get-Item "new_image.jpg"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements/1" `
    -Method POST `
    -Headers $headers `
    -Form $form
```

**PowerShell Example - Remove Image:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

$body = @{
    remove_image = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements/1" `
    -Method POST `
    -Headers $headers `
    -Body $body `
    -ContentType "application/json"
```

### Delete Announcement

**Endpoint:** `DELETE /api/admin/announcements/{id}`  
**Auth:** Required

**PowerShell Example:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements/1" `
    -Method DELETE `
    -Headers $headers
```

---

## 🎨 Asset Management (Admin Only)

### Upload Image

**Endpoint:** `POST /api/admin/assets/upload-image`  
**Auth:** Required

**Form Data:**
- `image` (required) - Image file
- `folder` (optional) - Folder name (default: "images")

**PowerShell Example:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

$form = @{
    image = Get-Item "image.jpg"
    folder = "announcements"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/assets/upload-image" `
    -Method POST `
    -Headers $headers `
    -Form $form
```

### List All Assets

**Endpoint:** `GET /api/admin/assets`  
**Auth:** Required

---

## 📊 Complete Workflow Example

### 1. Login as Admin

```powershell
# Login
$loginBody = @{
    email = "admin@pengumuman.com"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:8000/api/admin/login" `
    -Method POST `
    -Body $loginBody `
    -ContentType "application/json"

$token = $response.data.token
$headers = @{ Authorization = "Bearer $token" }

Write-Host "✅ Logged in as: $($response.data.user.name)" -ForegroundColor Green
```

### 2. Create Announcement with Image

```powershell
# Create test image (or use existing)
"Test content" | Out-File -FilePath "test_announcement.txt"

# Create announcement
$form = @{
    title = "Pengumuman Libur Akhir Tahun"
    content = @"
Dengan hormat kami sampaikan bahwa kantor akan libur pada:
- Tanggal: 25-31 Desember 2025
- Kembali beroperasi: 2 Januari 2026

Terima kasih atas perhatiannya.
"@
    status = "published"
}

$result = Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements" `
    -Method POST `
    -Headers $headers `
    -Form $form

Write-Host "✅ Announcement created with ID: $($result.data.id)" -ForegroundColor Green
```

### 3. View Public Announcements

```powershell
# No auth required
$publicAnnouncements = Invoke-RestMethod -Uri "http://localhost:8000/api/announcements"

Write-Host "📢 Public Announcements:" -ForegroundColor Cyan
$publicAnnouncements.data | Format-Table -Property id, title, published_at
```

### 4. Update Announcement

```powershell
$updateBody = @{
    status = "archived"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/admin/announcements/1" `
    -Method POST `
    -Headers $headers `
    -Body $updateBody `
    -ContentType "application/json"

Write-Host "✅ Announcement archived" -ForegroundColor Green
```

---

## 🔑 Admin Credentials

| Email | Password | Role |
|-------|----------|------|
| admin@pengumuman.com | admin123 | Admin |
| test@admin.com | password | Admin |

---

## 📁 Database Tables

### users
- Standard Laravel users table
- Untuk admin login

### announcements
- `id` - Primary key
- `title` - Judul pengumuman
- `content` - Isi pengumuman
- `image_url` - URL gambar (from asset container)
- `image_path` - Path file di storage
- `status` - draft/published/archived
- `created_by` - Foreign key ke users
- `published_at` - Timestamp publikasi
- `created_at`, `updated_at`, `deleted_at`

---

## 🌐 Endpoints Summary

### Public Routes (No Auth)
- `GET /api/health` - Health check
- `GET /api/announcements` - List published announcements
- `GET /api/announcements/{id}` - Get single announcement

### Auth Routes
- `POST /api/admin/login` - Admin login
- `POST /api/admin/register` - Register new admin (optional)

### Protected Admin Routes
- `POST /api/admin/logout` - Logout
- `GET /api/admin/me` - Get current user
- `GET /api/admin/announcements` - List all (incl. drafts)
- `GET /api/admin/announcements/{id}` - Get single
- `POST /api/admin/announcements` - Create new
- `POST /api/admin/announcements/{id}` - Update
- `DELETE /api/admin/announcements/{id}` - Delete
- `GET /api/admin/assets` - List assets
- `POST /api/admin/assets/upload-image` - Upload image
- `POST /api/admin/assets/upload` - Upload file
- `DELETE /api/admin/assets/{path}` - Delete asset

---

**Status**: ✅ Ready to use  
**Base URL**: http://localhost:8000/api  
**Asset Server**: http://localhost:9000
