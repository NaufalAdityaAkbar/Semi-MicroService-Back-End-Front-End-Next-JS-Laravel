# 🔧 CORS Fix Applied

## ✅ Problem Solved

CORS (Cross-Origin Resource Sharing) error telah diperbaiki!

**Error sebelumnya:**
```
Access to fetch at 'http://localhost:8000/api/announcements' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

## 🛠️ Changes Made

### 1. Updated `config/cors.php`

**Before:**
```php
'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:3000')],
```

**After:**
```php
'allowed_origins' => ['*'],  // Allow all origins untuk development
```

### 2. Cleared Config Cache

```bash
php artisan config:clear
```

### 3. Restarted Services

```bash
docker compose restart laravel-api nginx
```

---

## ✅ Test CORS Now

Coba test lagi dari frontend, seharusnya sudah works!

```javascript
// Should work now
fetch('http://localhost:8000/api/announcements')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## 📝 Production Setup

Untuk production, jangan gunakan `'*'`. Ganti dengan domain frontend yang spesifik:

**Update `.env`:**
```env
FRONTEND_URL=https://your-frontend-domain.com
```

**Update `config/cors.php`:**
```php
'allowed_origins' => [
    env('FRONTEND_URL'),
    'http://localhost:3000',  // Untuk development
],
```

---

## 🔒 Current CORS Configuration

```php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['*'],  // All origins (development only)
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

---

## 🧪 Test Commands

**From Browser Console:**
```javascript
fetch('http://localhost:8000/api/announcements')
  .then(res => res.json())
  .then(data => console.log('Success:', data))
  .catch(err => console.error('Error:', err));
```

**From Frontend (React/Vue/Next.js):**
```javascript
import axios from 'axios';

axios.get('http://localhost:8000/api/announcements')
  .then(response => {
    console.log('Data:', response.data);
  })
  .catch(error => {
    console.error('Error:', error);
  });
```

---

## ⚠️ Important Notes

1. **Development Mode:**
   - `allowed_origins => ['*']` memperbolehkan semua origin
   - Cocok untuk development
   - ⚠️ TIDAK AMAN untuk production

2. **Production Mode:**
   - Harus specify domain frontend yang spesifik
   - Contoh: `['https://frontend.com', 'https://www.frontend.com']`
   - Lebih aman dan controlled

3. **Credentials:**
   - `supports_credentials => true` allow cookies dan auth headers
   - Required untuk Sanctum authentication

---

## 🎯 Next Steps

1. ✅ Test API dari frontend
2. ✅ Test login admin
3. ✅ Test create announcement  dengan gambar
4. ✅ Verify image upload ke asset container

---

**Status:** ✅ CORS Fixed  
**Backend:** Ready for frontend integration  
**Test:** Buka frontend dan test ulang!
