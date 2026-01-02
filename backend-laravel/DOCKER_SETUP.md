# Docker Setup untuk Laravel API

## 🐳 Menjalankan Database MySQL dengan Docker

### 1. Start Docker Containers

Jalankan perintah ini di folder `database/`:

```bash
cd database
docker-compose up -d
```

Atau dari root project:

```bash
docker-compose -f database/docker-compose.yml up -d
```

### 2. Cek Status Container

```bash
docker ps
```

Anda akan melihat:
- `mysql_pengumuman` - MySQL Server (port 3306)
- `pma_pengumuman` - phpMyAdmin (port 8080)

### 3. Stop Docker Containers

```bash
cd database
docker-compose down
```

Atau:

```bash
docker-compose -f database/docker-compose.yml down
```

---

## ⚙️ Konfigurasi .env

File `.env` Anda sudah dikonfigurasi dengan setting berikut:

```env
# Database Configuration for Docker MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pengumuman_db
DB_USERNAME=pengumuman
DB_PASSWORD=pengumuman
```

**Penting**: Pastikan file `.env` Anda memiliki konfigurasi yang sama!

---

## 🔧 Setup Laravel setelah Docker Running

### 1. Install Dependencies (jika belum)

```bash
composer install
```

### 2. Generate Application Key

```bash
php artisan key:generate
```

### 3. Jalankan Migrations

```bash
php artisan migrate
```

### 4. (Optional) Seed Database

```bash
php artisan db:seed
```

### 5. Clear Cache

```bash
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

---

## 🌐 Akses Services

### MySQL Database
- **Host**: 127.0.0.1
- **Port**: 3306
- **Database**: pengumuman_db
- **Username**: pengumuman
- **Password**: pengumuman

### phpMyAdmin
- **URL**: http://localhost:8080
- **Username**: pengumuman
- **Password**: pengumuman

### Laravel API
- **URL**: http://localhost:8000 (setelah `php artisan serve`)
- **Health Check**: http://localhost:8000/api/health

---

## 📝 Informasi Docker Compose

### Services:

1. **MySQL 8.0**
   - Container: `mysql_pengumuman`
   - Port: 3306:3306
   - Volume: `mysql_data` (data persisten)

2. **phpMyAdmin**
   - Container: `pma_pengumuman`
   - Port: 8080:80
   - Auto-connect ke MySQL

### Network:
- Network: `pengumuman_net`
- Semua services terhubung dalam network yang sama

### Volumes:
- `mysql_data` - Menyimpan data MySQL (persisten)

---

## 🔍 Troubleshooting

### Port 3306 sudah digunakan?

Jika MySQL lokal sudah running, hentikan dulu atau ubah port di `docker-compose.yml`:

```yaml
ports:
  - "3307:3306"  # Ganti ke port 3307
```

Jangan lupa update `.env`:
```env
DB_PORT=3307
```

### Port 8080 sudah digunakan?

Ubah port phpMyAdmin di `docker-compose.yml`:

```yaml
ports:
  - "8081:80"  # Ganti ke port 8081
```

Akses: http://localhost:8081

### Container tidak bisa start?

```bash
# Lihat logs
docker logs mysql_pengumuman
docker logs pma_pengumuman

# Restart containers
docker-compose -f database/docker-compose.yml restart

# Rebuild containers
docker-compose -f database/docker-compose.yml up -d --force-recreate
```

### Koneksi database gagal?

1. Pastikan container MySQL running:
   ```bash
   docker ps | grep mysql_pengumuman
   ```

2. Test koneksi ke MySQL:
   ```bash
   docker exec -it mysql_pengumuman mysql -u pengumuman -ppengumuman pengumuman_db
   ```

3. Cek Laravel config:
   ```bash
   php artisan config:clear
   php artisan tinker
   >>> DB::connection()->getPdo();
   ```

---

## 🗑️ Reset Database

### Hapus semua data dan mulai dari awal:

```bash
# Stop containers
docker-compose -f database/docker-compose.yml down

# Hapus volumes (WARNING: Data akan hilang!)
docker-compose -f database/docker-compose.yml down -v

# Start ulang
docker-compose -f database/docker-compose.yml up -d

# Wait beberapa detik, lalu migrate
php artisan migrate:fresh --seed
```

---

## 📊 Backup & Restore Database

### Backup:

```bash
docker exec mysql_pengumuman mysqldump -u pengumuman -ppengumuman pengumuman_db > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restore:

```bash
docker exec -i mysql_pengumuman mysql -u pengumuman -ppengumuman pengumuman_db < backup.sql
```

Atau via phpMyAdmin di http://localhost:8080

---

## ✅ Checklist Setup

- [ ] File `database/docker-compose.yml` sudah ada
- [ ] File `.env` sudah dikonfigurasi dengan benar
- [ ] Docker sudah terinstall dan running
- [ ] Container MySQL dan phpMyAdmin sudah running (`docker ps`)
- [ ] Koneksi database berhasil (test via phpMyAdmin)
- [ ] Laravel migrations berhasil dijalankan
- [ ] API server running (`php artisan serve`)
- [ ] API health check berhasil (`/api/health`)

---

**Selamat! Setup Docker MySQL untuk Laravel API Anda sudah selesai! 🎉**
