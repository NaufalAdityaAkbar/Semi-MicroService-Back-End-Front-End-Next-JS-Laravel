# Quick Reference - API Only Laravel

## 🚀 Quick Start

```bash
# 1. Update .env
SESSION_DRIVER=array
FRONTEND_URL=http://localhost:3000

# 2. Clear cache
php artisan config:clear

# 3. Start server
php artisan serve
```

## 📍 Available Endpoints

```
GET  /api/health          - Health check
GET  /api/user            - Get authenticated user (requires auth)
```

## 🔧 Common Commands

```bash
# Create Model + Migration
php artisan make:model YourModel -m

# Create API Controller
php artisan make:controller Api/YourController

# View all routes
php artisan route:list

# Clear caches
php artisan config:clear
php artisan route:clear
php artisan cache:clear
```

## 📝 Creating API Endpoints

### 1. In `routes/api.php`:
```php
Route::apiResource('posts', \App\Http\Controllers\Api\PostController::class);
```

### 2. In your Controller:
```php
namespace App\Http\Controllers\Api;

class PostController extends ApiController
{
    public function index()
    {
        $data = Post::all();
        return $this->successResponse($data);
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
        ]);
        
        $post = Post::create($validated);
        return $this->successResponse($post, 'Created', 201);
    }
}
```

## 🔐 Adding Authentication

### Install Sanctum:
```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

### Create Auth Controller:
```php
namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends ApiController
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return $this->errorResponse('Invalid credentials', 401);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->successResponse([
            'user' => $user,
            'token' => $token,
        ], 'Login successful');
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->successResponse([
            'user' => $user,
            'token' => $token,
        ], 'Registration successful', 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return $this->successResponse(null, 'Logged out');
    }
}
```

### Auth Routes:
```php
// Public auth routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::apiResource('posts', PostController::class);
});
```

## 🧪 Testing

### Health Check:
```bash
# PowerShell
Invoke-WebRequest -Uri "http://localhost:8000/api/health"

# Browser
http://localhost:8000/api/health
```

### With Authentication:
```bash
# Login and get token
Invoke-RestMethod -Uri "http://localhost:8000/api/login" -Method POST -Body @{
    email = "user@example.com"
    password = "password"
} -ContentType "application/json"

# Use token in requests
$headers = @{
    "Authorization" = "Bearer YOUR_TOKEN_HERE"
    "Accept" = "application/json"
}

Invoke-RestMethod -Uri "http://localhost:8000/api/posts" -Headers $headers
```

## 📦 Response Helpers

```php
// Success response
return $this->successResponse($data, 'Message', 200);

// Error response
return $this->errorResponse('Error message', 400, $errors);

// Paginated response
$posts = Post::paginate(15);
return $this->paginatedResponse($posts, 'Posts retrieved');
```

## 🎯 API Resource Routes

`Route::apiResource('posts', PostController::class)` creates:

| Method | URI | Action |
|--------|-----|--------|
| GET | /api/posts | index |
| POST | /api/posts | store |
| GET | /api/posts/{id} | show |
| PUT/PATCH | /api/posts/{id} | update |
| DELETE | /api/posts/{id} | destroy |

## ⚡ Pro Tips

1. **Always use `ApiController`** as base class
2. **Validate all inputs** with `$request->validate()`
3. **Use API Resources** for complex data transformation
4. **Return consistent JSON** using helper methods
5. **Protect sensitive routes** with `auth:sanctum`
6. **Use environment variables** for configuration
7. **Clear cache** after config changes

## 📖 Full Documentation

See `API_SETUP.md` for comprehensive documentation.
See `MIGRATION_SUMMARY.md` for migration details.

---

**Happy Coding! 🚀**
