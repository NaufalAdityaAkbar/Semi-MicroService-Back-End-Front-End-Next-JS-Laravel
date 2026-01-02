# 🐳 Docker Setup untuk Laravel API

## 📋 Struktur Docker

```
backend-laravel/
├── Dockerfile              # Laravel API container
├── docker-compose.yml      # Orchestrasi semua services
├── .dockerignore          # File yang diabaikan saat build
├── .env.docker            # Environment untuk Docker
└── docker/
    └── nginx/
        └── nginx.conf     # Konfigurasi Nginx
```

## 🚀 Quick Start

### 1. Copy .env untuk Docker

```bash
Copy-Item .env.docker .env
```

### 2. Generate Application Key

```bash
php artisan key:generate
```

### 3. Build dan Start Containers

```bash
docker-compose up -d --build
```

### 4. Tunggu MySQL Ready (±30 detik)

```bash
docker-compose logs -f mysql
# Tunggu sampai muncul: "ready for connections"
```

### 5. Jalankan Migrations

```bash
docker-compose exec laravel-api php artisan migrate
```

### 6. Test API

Buka browser:
```
http://localhost:8000/api/health
```

---

## 🔧 Services

| Service | Container Name | Port | Description |
|---------|---------------|------|-------------|
| **MySQL** | mysql_pengumuman | 3306 | Database server |
| **phpMyAdmin** | pma_pengumuman | 8080 | Database admin |
| **Laravel API** | laravel_api_pengumuman | - | PHP-FPM application |
| **Nginx** | nginx_pengumuman | 8000 | Web server |

---

## 📝 Environment Variables

### Untuk Development (Docker):

```env
# Database - gunakan nama service
DB_HOST=mysql

# App URL
APP_URL=http://localhost:8000

# Frontend URL untuk CORS
FRONTEND_URL=http://localhost:3000
```

### Untuk Production (Server lokal):

```env
# Database - gunakan IP
DB_HOST=127.0.0.1

# App URL
APP_URL=https://your-domain.com

# Frontend URL untuk CORS
FRONTEND_URL=https://your-frontend.com
```

---

## 🛠️ Commands

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### Rebuild Services
```bash
docker-compose up -d --build
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f laravel-api
docker-compose logs -f mysql
docker-compose logs -f nginx
```

### Execute Commands in Container
```bash
# Artisan commands
docker-compose exec laravel-api php artisan migrate
docker-compose exec laravel-api php artisan db:seed
docker-compose exec laravel-api php artisan config:clear

# Composer
docker-compose exec laravel-api composer install
docker-compose exec laravel-api composer update

# Shell access
docker-compose exec laravel-api bash
```

### Database Commands
```bash
# MySQL shell
docker-compose exec mysql mysql -u pengumuman -ppengumuman pengumuman_db

# Backup database
docker-compose exec mysql mysqldump -u pengumuman -ppengumuman pengumuman_db > backup.sql

# Restore database
docker-compose exec -T mysql mysql -u pengumuman -ppengumuman pengumuman_db < backup.sql
```

---

## 🔍 Access Services

### Laravel API
```
http://localhost:8000
http://localhost:8000/api/health
```

### phpMyAdmin
```
http://localhost:8080
Username: pengumuman
Password: pengumuman
```

### MySQL Database (from host)
```
Host: 127.0.0.1
Port: 3306
Database: pengumuman_db
Username: pengumuman
Password: pengumuman
```

---

## 📦 Project Structure

```
backend-laravel/
├── app/
│   └── Http/
│       ├── Controllers/
│       │   └── Api/           # API Controllers
│       └── Middleware/
├── config/
│   ├── cors.php               # CORS config
│   └── session.php            # Session config
├── routes/
│   ├── api.php                # API routes
│   └── web.php                # Disabled
├── docker/
│   └── nginx/
│       └── nginx.conf         # Nginx config
├── Dockerfile                 # Laravel container
├── docker-compose.yml         # Docker orchestration
└── .env                       # Environment config
```

---

## 🧪 Testing

### Test API Endpoint

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/health"
```

**cURL:**
```bash
curl http://localhost:8000/api/health
```

**Browser:**
```
http://localhost:8000/api/health
```

Expected response:
```json
{
    "status": "OK",
    "message": "API is running",
    "timestamp": "2025-12-19T10:27:48.000000Z"
}
```

---

## 🔄 Development Workflow

### 1. Start Development
```bash
docker-compose up -d
```

### 2. Make Changes
Edit your code in `app/`, `routes/`, etc.

### 3. Clear Cache (if needed)
```bash
docker-compose exec laravel-api php artisan config:clear
docker-compose exec laravel-api php artisan cache:clear
docker-compose exec laravel-api php artisan route:clear
```

### 4. Create Migration
```bash
docker-compose exec laravel-api php artisan make:migration create_products_table
```

### 5. Run Migration
```bash
docker-compose exec laravel-api php artisan migrate
```

### 6. Create Controller
```bash
docker-compose exec laravel-api php artisan make:controller Api/ProductController
```

### 7. Test API
```bash
Invoke-RestMethod -Uri "http://localhost:8000/api/products"
```

---

## 🗑️ Clean Up

### Remove Containers (keep data)
```bash
docker-compose down
```

### Remove Containers and Volumes (DELETE DATA!)
```bash
docker-compose down -v
```

### Remove Images
```bash
docker-compose down --rmi all
```

### Complete Clean (WARNING: Deletes everything!)
```bash
docker-compose down -v --rmi all
docker system prune -a
```

---

## 🐛 Troubleshooting

### Port Already in Use

**Problem:** Port 3306, 8000, or 8080 already in use

**Solution:** Change ports in `docker-compose.yml`:
```yaml
ports:
  - "3307:3306"  # MySQL
  - "8001:80"    # Nginx
  - "8081:80"    # phpMyAdmin
```

### MySQL Connection Failed

**Problem:** `SQLSTATE[HY000] [2002] Connection refused`

**Solution:**
```bash
# Check if MySQL is ready
docker-compose logs mysql

# Wait for "ready for connections"
# Then restart Laravel
docker-compose restart laravel-api
```

### Permission Denied (storage)

**Problem:** Cannot write to storage directory

**Solution:**
```bash
docker-compose exec laravel-api chmod -R 777 storage
docker-compose exec laravel-api chmod -R 777 bootstrap/cache
```

### Composer Install Failed

**Problem:** Dependencies not installed

**Solution:**
```bash
docker-compose exec laravel-api composer install
```

### Nginx 502 Bad Gateway

**Problem:** PHP-FPM not responding

**Solution:**
```bash
# Check if PHP-FPM is running
docker-compose ps

# Restart Laravel container
docker-compose restart laravel-api

# Check logs
docker-compose logs laravel-api
```

---

## 🔐 Production Deployment

### 1. Update .env for Production
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com

DB_HOST=your-db-host
DB_DATABASE=your-db-name
DB_USERNAME=your-db-user
DB_PASSWORD=your-secure-password

FRONTEND_URL=https://your-frontend.com
```

### 2. Optimize for Production
```bash
docker-compose exec laravel-api composer install --optimize-autoloader --no-dev
docker-compose exec laravel-api php artisan config:cache
docker-compose exec laravel-api php artisan route:cache
docker-compose exec laravel-api php artisan view:cache
```

### 3. Set Proper Permissions
```bash
docker-compose exec laravel-api chmod -R 755 storage
docker-compose exec laravel-api chmod -R 755 bootstrap/cache
```

---

## ✅ Checklist Setup

- [ ] Docker dan Docker Compose terinstall
- [ ] File `.env` sudah dikonfigurasi (copy dari `.env.docker`)
- [ ] Application key sudah di-generate
- [ ] `docker-compose up -d --build` berhasil
- [ ] MySQL container running dan ready
- [ ] Migrations berhasil dijalankan
- [ ] API health check berhasil (`http://localhost:8000/api/health`)
- [ ] phpMyAdmin accessible (`http://localhost:8080`)

---

**Selamat! Laravel API Anda sekarang berjalan di Docker! 🎉**
