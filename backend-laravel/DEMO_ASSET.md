# 🚀 QUICK START - Asset Container Demo

## Test 1: Health Check

```powershell
# Test API
Invoke-RestMethod -Uri "http://localhost:8000/api/health"

# Test Asset Server
Invoke-RestMethod -Uri "http://localhost:9000/health"
```

## Test 2: Upload Text File

```powershell
# 1. Create test file
"Hello from Asset Container!`n`nThis is a demo text file." | Out-File -FilePath "demo.txt" -Encoding UTF8

# 2. Upload via API
$form = @{
    file = Get-Item "demo.txt"
    folder = "demo"
}

$result = Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload" -Method POST -Form $form

# 3. Show result
$result | ConvertTo-Json

# 4. Open uploaded file
Start-Process $result.data.url
```

## Test 3: Upload Image (if you have one)

```powershell
# Replace with your image path
$imagePath = "C:\path\to\your\image.jpg"

if (Test-Path $imagePath) {
    $form = @{
        image = Get-Item $imagePath
        folder = "images"
    }
    
    $result = Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload-image" -Method POST -Form $form
    
    Write-Host "Image uploaded! URL: $($result.data.url)" -ForegroundColor Green
    Start-Process $result.data.url
} else {
    Write-Host "Image not found. Create or use existing image." -ForegroundColor Yellow
}
```

## Test 4: List All Assets

```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/assets" | ConvertTo-Json -Depth 5
```

## Test 5: Browse Assets Directory

```powershell
Start-Process "http://localhost:9000/assets/"
```

## Test 6: Create Multiple Files

```powershell
# Create multiple test files
1..3 | ForEach-Object {
    $content = "Test file number $_`nCreated at $(Get-Date)"
    $content | Out-File -FilePath "test$_.txt"
    
    $form = @{
        file = Get-Item "test$_.txt"
        folder = "tests"
    }
    
    $result = Invoke-RestMethod -Uri "http://localhost:8000/api/assets/upload" -Method POST -Form $form
    Write-Host "Uploaded: $($result.data.url)" -ForegroundColor Cyan
}

# View all uploaded files
Start-Process "http://localhost:9000/assets/tests/"
```

## Cleanup Test Files

```powershell
Remove-Item "demo.txt" -ErrorAction SilentlyContinue
Remove-Item "test*.txt" -ErrorAction SilentlyContinue
```

---

## 🌐 URLs Reference

- **Asset Server**: http://localhost:9000
- **Asset Browser**: http://localhost:9000/assets/
- **Upload API**:  http://localhost:8000/api/assets/upload
- **Image Upload**: http://localhost:8000/api/assets/upload-image
- **List Assets**: http://localhost:8000/api/assets

---

## Expected Response Format

```json
{
    "success": true,
    "message": "Asset uploaded successfully",
    "data": {
        "name": "1734590400_demo.txt",
        "path": "demo/1734590400_demo.txt",
        "url": "http://localhost:9000/assets/demo/1734590400_demo.txt",
        "size": 45,
        "type": "text"
    }
}
```

---

**Copy dan paste command di atas untuk test Asset Container!** 🎉
