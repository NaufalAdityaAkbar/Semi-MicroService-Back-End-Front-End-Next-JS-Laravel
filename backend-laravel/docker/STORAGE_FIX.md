# Docker Storage Permission Fix

## Problem
Error saat upload gambar pengumuman: "Unable to create a directory at /var/www/html/storage/app/public/assets/announcements"

## Root Cause
1. Direktori `storage/app/public/assets/announcements` belum dibuat di dalam Docker container
2. Permission tidak cukup (755) untuk www-data user membuat direktori baru
3. Tidak ada initialization script saat container start

## Solution Applied

### 1. Updated Dockerfile
- Membuat direktori storage structure secara eksplisit
- Mengubah permission dari `755` ke `775` untuk storage
- Menambahkan entrypoint script

### 2. Created Entrypoint Script (`docker/entrypoint.sh`)
- Ensures directories exist pada setiap container start
- Set ownership ke www-data:www-data
- Set permission 775

### 3. Updated docker-compose.yml
- Volume mapping untuk assets_data sudah benar
- Shared volume antara laravel-api dan asset-gambarmonologi

## How to Apply

```bash
# 1. Rebuild containers
docker-compose down
docker-compose up -d --build

# 2. Verify directories
docker exec laravel_api_pengumuman ls -la /var/www/html/storage/app/public/assets/

# 3. Verify permissions
docker exec laravel_api_pengumuman ls -la /var/www/html/storage/app/public/assets/announcements/
```

## Expected Directory Structure

```
/var/www/html/storage/
├── app/
│   ├── private/
│   └── public/
│       └── assets/
│           └── announcements/  (775, owned by www-data:www-data)
├── framework/
│   ├── cache/
│   ├── sessions/
│   └── views/
└── logs/
```

## Testing Upload

1. Login ke admin panel: http://localhost:3000/admin/login
2. Navigate to Create Announcement
3. Fill form and upload image
4. Submit - should work without errors
5. Verify image accessible at: http://localhost:9000/assets/announcements/[filename]

## Common Issues

### Issue: Permission Denied
**Solution**: Run entrypoint manually
```bash
docker exec -it laravel_api_pengumuman sh /usr/local/bin/entrypoint.sh php-fpm
```

### Issue: Directory Not Found
**Solution**: Recreate container
```bash
docker-compose up -d --force-recreate laravel-api
```

### Issue: Image Not Accessible from Asset Server
**Solution**: Check volume mapping
```bash
docker exec ASSET-gambarmonologi ls -la /usr/share/nginx/html/assets/announcements/
```

## Notes
- Permission 775 allows www-data user to create subdirectories
- Entrypoint ensures consistency across container restarts
- Shared volume ensures asset server can serve uploaded files
