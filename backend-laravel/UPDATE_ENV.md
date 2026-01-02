# 🔧 INSTRUKSI: Update File .env Anda

## ❗ PENTING: Konfigurasi Database

Buka file `.env` Anda dan **PASTIKAN** bagian database memiliki nilai seperti ini:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pengumuman_db
DB_USERNAME=pengumuman
DB_PASSWORD=pengumuman
```

## ⚠️ Masalah yang Terdeteksi

Saat ini konfigurasi Anda menunjukkan:
- `DB_HOST=mysql_pengumuman` ← **SALAH** (ini nama container Docker)

Seharusnya:
- `DB_HOST=127.0.0.1` ← **BENAR** (localhost)

---

## 📋 Langkah-langkah:

### 1. Edit file `.env`
Lokasi: `e:\Naufal\smester 7\tugas\semi microservcie\backend-laravel\.env`

### 2. Cari baris-baris berikut dan ubah:

**SEBELUM:**
```env
DB_CONNECTION=???
DB_HOST=mysql_pengumuman  # atau apapun yang ada
DB_PORT=???
DB_DATABASE=???
DB_USERNAME=???
DB_PASSWORD=???
```

**SESUDAH:**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pengumuman_db
DB_USERNAME=pengumuman
DB_PASSWORD=pengumuman
```

### 3. Pastikan juga konfigurasi berikut ada di `.env`:

```env
# Session untuk API
SESSION_DRIVER=array

# Cache
CACHE_STORE=file

# CORS
FRONTEND_URL=http://localhost:3000
```

### 4. Setelah edit, jalankan:

```bash
php artisan config:clear
php artisan cache:clear
php artisan migrate
```

---

## ✅ Verifikasi

Setelah update, cek konfigurasi dengan:

```bash
php artisan tinker --execute="echo config('database.connections.mysql.host');"
```

Harusnya output: `127.0.0.1`

---

## 📄 Template .env Lengkap

Jika ingin ganti seluruh file, gunakan template ini:

```env
APP_NAME="Laravel API"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database Configuration for Docker MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pengumuman_db
DB_USERNAME=pengumuman
DB_PASSWORD=pengumuman

# Session Configuration (API-only)
SESSION_DRIVER=array
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null

# CORS Configuration for API
FRONTEND_URL=http://localhost:3000

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=local
QUEUE_CONNECTION=database

CACHE_STORE=file

LOG_CHANNEL=stack
LOG_LEVEL=debug

MAIL_MAILER=log
```

Lalu jalankan:
```bash
php artisan key:generate
php artisan config:clear
php artisan migrate
```

---

**Silakan update file `.env` Anda dan jalankan command di atas!**
