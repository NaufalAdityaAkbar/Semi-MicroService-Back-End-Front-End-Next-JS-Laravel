# 🌐 Environment Variables Configuration

Create a `.env.local` file in the root directory with these variables:

```env
# Backend API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Asset/Media Storage URL (Docker asset container)
NEXT_PUBLIC_ASSET_URL=http://localhost:8000/storage

# Auto-refresh interval for digital signage (in milliseconds)
NEXT_PUBLIC_REFRESH_INTERVAL=30000

# Slideshow interval (in milliseconds)  
NEXT_PUBLIC_SLIDESHOW_INTERVAL=5000
```

## Usage in Code

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const ASSET_URL = process.env.NEXT_PUBLIC_ASSET_URL;
const REFRESH_INTERVAL = parseInt(process.env.NEXT_PUBLIC_REFRESH_INTERVAL || '30000');
const SLIDESHOW_INTERVAL = parseInt(process.env.NEXT_PUBLIC_SLIDESHOW_INTERVAL || '5000');
```

## Environment for Production

For production deployment on cloud:

```env
NEXT_PUBLIC_API_URL=http://YOUR_DOCKER_IP:8000/api
NEXT_PUBLIC_ASSET_URL=http://YOUR_DOCKER_IP:8000/storage
```

Replace `YOUR_DOCKER_IP` with your actual Docker host IP address.
