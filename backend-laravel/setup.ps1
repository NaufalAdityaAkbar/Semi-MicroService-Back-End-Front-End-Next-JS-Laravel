# Setup Script untuk Laravel API + Docker MySQL

Write-Host "=== Laravel API + Docker MySQL Setup ===" -ForegroundColor Cyan
Write-Host ""

# 1. Check if Docker is running
Write-Host "1. Checking Docker..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "   ✓ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Docker is not running. Please start Docker first!" -ForegroundColor Red
    exit 1
}

# 2. Start Docker Compose
Write-Host ""
Write-Host "2. Starting Docker containers..." -ForegroundColor Yellow
docker-compose -f database/docker-compose.yml up -d
Write-Host "   ✓ Docker containers started" -ForegroundColor Green

# 3. Wait for MySQL to be ready
Write-Host ""
Write-Host "3. Waiting for MySQL to be ready (30 seconds)..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

# Test MySQL connection
$maxRetries = 5
$retry = 0
$connected = $false

while (-not $connected -and $retry -lt $maxRetries) {
    try {
        docker exec mysql_pengumuman mysql -u pengumuman -ppengumuman -e "SELECT 1" 2>&1 | Out-Null
        $connected = $true
        Write-Host "   ✓ MySQL is ready!" -ForegroundColor Green
    } catch {
        $retry++
        Write-Host "   Retrying... ($retry/$maxRetries)" -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    }
}

if (-not $connected) {
    Write-Host "   ✗ Could not connect to MySQL!" -ForegroundColor Red
    exit 1
}

# 4. Create or update .env file
Write-Host ""
Write-Host "4. Creating .env file..." -ForegroundColor Yellow

if (Test-Path ".env") {
    Write-Host "   .env already exists. Creating backup..." -ForegroundColor Yellow
    Copy-Item ".env" ".env.backup.$(Get-Date -Format 'yyyyMMdd_HHmmss')"
}

# Create .env content
$envContent = @"
APP_NAME="Laravel API"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

APP_LOCALE=en
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=en_US

APP_MAINTENANCE_DRIVER=file

BCRYPT_ROUNDS=12

LOG_CHANNEL=stack
LOG_STACK=single
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

# Database Configuration for Docker MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pengumuman_db
DB_USERNAME=pengumuman
DB_PASSWORD=pengumuman

# Session Configuration (API-only - stateless)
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
CACHE_PREFIX=

MEMCACHED_HOST=127.0.0.1

REDIS_CLIENT=phpredis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=log
MAIL_SCHEME=null
MAIL_HOST=127.0.0.1
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="`${APP_NAME}"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

VITE_APP_NAME="`${APP_NAME}"
"@

Set-Content -Path ".env" -Value $envContent
Write-Host "   ✓ .env file created" -ForegroundColor Green

# 5. Generate Application Key
Write-Host ""
Write-Host "5. Generating application key..." -ForegroundColor Yellow
php artisan key:generate
Write-Host "   ✓ Application key generated" -ForegroundColor Green

# 6. Clear config cache
Write-Host ""
Write-Host "6. Clearing config cache..." -ForegroundColor Yellow
php artisan config:clear
php artisan cache:clear
Write-Host "   ✓ Cache cleared" -ForegroundColor Green

# 7. Run migrations
Write-Host ""
Write-Host "7. Running database migrations..." -ForegroundColor Yellow
php artisan migrate --force
Write-Host "   ✓ Migrations completed" -ForegroundColor Green

# 8. Display summary
Write-Host ""
Write-Host "=== Setup Complete! ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Services available at:" -ForegroundColor White
Write-Host "  • MySQL Database: 127.0.0.1:3306" -ForegroundColor White
Write-Host "  • phpMyAdmin: http://localhost:8080" -ForegroundColor White
Write-Host "    Username: pengumuman" -ForegroundColor Gray
Write-Host "    Password: pengumuman" -ForegroundColor Gray
Write-Host ""
Write-Host "To start Laravel server:" -ForegroundColor White
Write-Host "  php artisan serve" -ForegroundColor Yellow
Write-Host ""
Write-Host "Then visit:" -ForegroundColor White
Write-Host "  http://localhost:8000/api/health" -ForegroundColor Yellow
Write-Host ""
