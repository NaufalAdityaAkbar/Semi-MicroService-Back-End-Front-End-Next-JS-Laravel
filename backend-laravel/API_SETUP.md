# API-Only Laravel Application

This Laravel application has been configured as API-only.

## Configuration Changes

### 1. Routing
- ✅ API routes enabled in `routes/api.php`
- ✅ Web routes disabled in `routes/web.php`
- ✅ All API routes prefixed with `/api`
- ✅ Bootstrap configuration updated in `bootstrap/app.php`

### 2. Middleware
- ✅ Removed session middleware
- ✅ Removed cookie encryption
- ✅ Removed CSRF protection
- ✅ Added CORS support

### 3. Session Configuration
- ✅ Changed session driver to `array` (stateless)
- ✅ Sessions not persisted (suitable for token-based auth)

### 4. CORS Configuration
- ✅ Created `config/cors.php`
- ✅ Configured to accept requests from frontend
- ✅ Supports credentials for authentication

### 5. Controllers
- ✅ Created `ApiController` base class
- ✅ Helper methods for consistent JSON responses
- ✅ Example controller for reference

## API Structure

### Routes
All routes are defined in `routes/api.php` and automatically prefixed with `/api`.

Example:
```php
Route::apiResource('examples', ExampleController::class);
```

This creates:
- `GET /api/examples` - List all
- `POST /api/examples` - Create new
- `GET /api/examples/{id}` - Show one
- `PUT/PATCH /api/examples/{id}` - Update
- `DELETE /api/examples/{id}` - Delete

### Response Format

All API responses follow this structure:

**Success Response:**
```json
{
    "success": true,
    "message": "Success message",
    "data": { ... }
}
```

**Error Response:**
```json
{
    "success": false,
    "message": "Error message",
    "errors": { ... }
}
```

**Paginated Response:**
```json
{
    "success": true,
    "message": "Success message",
    "data": [...],
    "pagination": {
        "total": 100,
        "per_page": 15,
        "current_page": 1,
        "last_page": 7,
        "from": 1,
        "to": 15
    }
}
```

## Environment Configuration

Update your `.env` file:

```env
# Session (must be 'array' for API-only)
SESSION_DRIVER=array

# CORS - Set your frontend URL
FRONTEND_URL=http://localhost:3000

# Database (configure as needed)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

## Authentication

For API authentication, consider using:

1. **Laravel Sanctum** (Recommended for SPAs)
   ```bash
   composer require laravel/sanctum
   php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
   php artisan migrate
   ```

2. **Laravel Passport** (For OAuth2)
   ```bash
   composer require laravel/passport
   ```

3. **JWT** (Third-party)
   ```bash
   composer require tymon/jwt-auth
   ```

## Creating Controllers

Create API controllers in `app/Http/Controllers/Api/`:

```bash
php artisan make:controller Api/YourController
```

Extend the `ApiController` base class:

```php
<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;

class YourController extends ApiController
{
    public function index()
    {
        $data = YourModel::all();
        return $this->successResponse($data);
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([...]);
        $item = YourModel::create($validated);
        return $this->successResponse($item, 'Created', 201);
    }
}
```

## Testing the API

Test your API endpoints:

```bash
# Using curl
curl http://localhost:8000/api/examples

# Using HTTPie
http GET http://localhost:8000/api/examples

# Or use Postman, Insomnia, etc.
```

## Next Steps

1. ✅ Update `.env` with your configuration
2. ✅ Install authentication package (Sanctum recommended)
3. ✅ Create your models and migrations
4. ✅ Create your API controllers
5. ✅ Define your API routes
6. ✅ Test your endpoints

## Example Usage

An example controller has been created at:
- `app/Http/Controllers/Api/ExampleController.php`

You can test it by adding this to `routes/api.php`:
```php
Route::apiResource('examples', App\Http\Controllers\Api\ExampleController::class);
```

Then visit: `http://localhost:8000/api/examples`

---

**Note:** Remember to remove the example controller and routes when you're ready to build your actual API.
