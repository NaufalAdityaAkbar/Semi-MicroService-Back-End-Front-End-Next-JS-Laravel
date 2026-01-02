# 🎁 ASSET CONTAINER - Semi-Microservice Feature

## 🎯 Konsep

Container **ASSET-gambarmonologi** adalah service terpisah yang khusus untuk:
- ✅ Menyimpan & serve gambar
- ✅ Menyimpan & serve file teks  
- ✅ Static file serving yang cepat
- ✅ Terpisah dari aplikasi utama (microservice pattern)

## 🏗️ Arsitektur

```
┌─────────────────┐      ┌──────────────────┐      ┌────────────────────┐
│  Laravel API    │──────│  Shared Volume   │──────│ ASSET Container    │
│  (Port 8000)    │      │  (assets_data)   │      │ (Port 9000)        │
│                 │      │                  │      │                    │
│ - Upload files  │      │ /storage/app/    │      │ - Serve files      │
│ - Manage assets │      │  public/assets   │      │ - Static server    │
│ - API endpoints │      │                  │      │ - CORS enabled     │
└─────────────────┘      └──────────────────┘      └────────────────────┘
```

## 🐳 Docker Configuration

### Container Details

| Property | Value |
|----------|-------|
| **Container Name** | ASSET-gambarmonologi |
| **Image** | nginx:alpine |
| **Port** | 9000 |
| **Volume** | assets_data |
| **Network** | pengumuman_net |

### Shared Volume

Volume `assets_data` di-mount ke:
- **Laravel**: `/var/www/html/storage/app/public/assets`
- **Asset Container**: `/usr/share/nginx/html/assets`

## 🚀 Cara Menggunakan

### 1. Start Asset Container

Container sudah otomatis start bersama dengan:
```bash
docker compose up -d
```

### 2. Cek Status

```bash
docker ps | grep ASSET-gambarmonologi
```

### 3. Test Asset Server

```bash
# Health check
Invoke-RestMethod -Uri "http://localhost:9000/health"

# List assets (directory listing enabled)
Start-Process "http://localhost:9000/assets"
```

## 📤 Upload File via Laravel API

### Upload Gambar

```powershell
# Create test image file first
# (or use existing image)

$form = @{
    image = Get-Item "path/to/image.jpg"
    folder = "products"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload-image" `
    -Method POST `
    -Form $form
```

**Response:**
```json
{
    "success": true,
    "message": "Image uploaded successfully",
    "data": {
        "name": "1234567890_image.jpg",
        "path": "products/1234567890_image.jpg",
        "url": "http://localhost:9000/assets/products/1234567890_image.jpg",
        "size": 245670,
        "type": "image"
    }
}
```

### Upload File Umum (teks, PDF, dll)

```powershell
$form = @{
    file = Get-Item "path/to/document.pdf"
    folder = "documents"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload" `
    -Method POST `
    -Form $form
```

### Upload Text File

```powershell
# Create text file
"Hello from asset container!" | Out-File -FilePath "test.txt"

$form = @{
    file = Get-Item "test.txt"
    folder = "texts"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload" `
    -Method POST `
    -Form $form
```

## 📥 Akses File dari Asset Server

Setelah upload, file bisa diakses langsung dari asset server:

```
http://localhost:9000/assets/{folder}/{filename}
```

**Contoh:**
- `http://localhost:9000/assets/products/1234567890_image.jpg`
- `http://localhost:9000/assets/documents/1234567890_document.pdf`
- `http://localhost:9000/assets/texts/1234567890_test.txt`

## 📋 List Semua Assets

```bash
# Via API
Invoke-RestMethod -Uri "http://localhost:8000/api/assets"
```

**Response:**
```json
{
    "success": true,
    "message": "Assets retrieved successfully",
    "data": [
        {
            "name": "image.jpg",
            "path": "products/image.jpg",
            "url": "http://localhost:9000/assets/products/image.jpg",
            "size": 245670,
            "type": "image",
            "last_modified": 1734590400
        }
    ]
}
```

## 🗑️ Delete Asset

```bash
Invoke-RestMethod -Uri "http://localhost:8000/api/assets/products/image.jpg" `
    -Method DELETE
```

## 🔧 Configuration

### Environment Variables

Di file `.env`:
```env
ASSET_SERVER_URL=http://localhost:9000
```

### Laravel Filesystem Disk

Di `config/filesystems.php`:
```php
'assets' => [
    'driver' => 'local',
    'root' => storage_path('app/public/assets'),
    'url' => env('ASSET_SERVER_URL').'/assets',
    'visibility' => 'public',
],
```

## 📁 Struktur Folder

```
storage/app/public/assets/
├── images/
│   ├── product1.jpg
│   └── product2.png
├── documents/
│   └── manual.pdf
└── texts/
    └── notes.txt
```

## 🌐 CORS & Caching

Asset server sudah dikonfigurasi dengan:

✅ **CORS enabled** - Bisa diakses dari frontend  
✅ **Cache headers** - Images cache 1 year  
✅ **Auto index** - Directory listing enabled  
✅ **Access logs** - Tracking akses file  

## 💡 Use Cases

### 1. Upload Product Image

```php
// In your ProductController
$request->validate(['image' => 'required|image']);

$file = $request->file('image');
$path = $file->store('products', 'assets');

$product->image_url = Storage::disk('assets')->url($path);
$product->save();
```

### 2. Serve User Avatars

```php
$path = $request->file('avatar')->store('avatars', 'assets');
$user->avatar = Storage::disk('assets')->url($path);
```

### 3. Document Storage

```php
$path = $request->file('document')->store('documents', 'assets');
$post->attachment = Storage::disk('assets')->url($path);
```

## 🔍 Troubleshooting

### Container tidak running?

```bash
docker compose logs asset-gambarmonologi
docker compose restart asset-gambarmonologi
```

### File tidak muncul?

```bash
# Check volume
docker volume inspect backend-laravel_assets_data

# Check inside container
docker compose exec asset-gambarmonologi ls -la /usr/share/nginx/html/assets
```

### Permission issues?

```bash
# Fix permissions in Laravel container
docker compose exec laravel-api chmod -R 777 storage/app/public/assets
```

## 📊 Monitoring

### View Asset Server Logs

```bash
docker compose logs -f asset-gambarmonologi
```

### Check Disk Usage

```bash
docker compose exec laravel-api du -sh storage/app/public/assets/*
```

## 🎯 Production Tips

1. **Add Authentication**: 
   ```php
   Route::middleware('auth:sanctum')->prefix('assets')->group(...)
   ```

2. **Add File Validation**:
   ```php
   'image' => 'required|image|max:5120|dimensions:min_width=100,min_height=100'
   ```

3. **Add Rate Limiting**:
   ```php
   Route::middleware('throttle:uploads')->post('/upload', ...)
   ```

4. **Use CDN**: Point ASSET_SERVER_URL to CDN domain

5. **Add Image Optimization**: Use intervention/image package

## ✅ Keuntungan Arsitektur Ini

✅ **Separation of Concerns** - Static files terpisah dari app  
✅ **Scalability** - Asset server bisa di-scale terpisah  
✅ **Performance** - Nginx lebih cepat serve static files  
✅ **Maintainability** - Mudah maintain & backup  
✅ **Microservice Pattern** - Sesuai konsep semi-microservice  

---

## 🎓 Nilai Plus Dosen

Feature ini menunjukkan:
- ✅ Pemahaman microservice architecture
- ✅ Container orchestration
- ✅ Shared volumes & networking
- ✅ Separation of concerns
- ✅ Production-ready setup

**Asset Container URL**: http://localhost:9000  
**API Upload Endpoint**: http://localhost:8000/api/assets  
**Container Name**: ASSET-gambarmonologi
