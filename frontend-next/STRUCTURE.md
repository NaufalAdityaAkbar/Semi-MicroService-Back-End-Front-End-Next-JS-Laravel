# 📊 Project Structure & Flow Diagram

## 🗂️ File Structure

```
frontend-next/
│
├── 📁 app/
│   ├── 📄 layout.tsx                    # Root Layout + AuthProvider wrapper
│   ├── 📄 globals.css                   # Design system, animations, utilities
│   ├── 📄 page.tsx                      # 🌐 PUBLIC: Landing page
│   │
│   ├── 📁 announcement/
│   │   └── 📁 [id]/
│   │       └── 📄 page.tsx              # 🌐 PUBLIC: Detail pengumuman
│   │
│   └── 📁 admin/
│       ├── 📄 layout.tsx                # 🔐 Protected layout dengan sidebar
│       │
│       ├── 📁 login/
│       │   └── 📄 page.tsx              # 🔓 Admin login page
│       │
│       ├── 📁 dashboard/
│       │   └── 📄 page.tsx              # 🔐 Admin dashboard + stats
│       │
│       └── 📁 announcements/
│           ├── 📄 page.tsx              # 🔐 Manage list (table view)
│           ├── 📁 create/
│           │   └── 📄 page.tsx          # 🔐 Create form
│           └── 📁 edit/
│               └── 📁 [id]/
│                   └── 📄 page.tsx      # 🔐 Edit form
│
├── 📁 components/
│   ├── 📄 Header.tsx                    # Public header dengan glassmorphism
│   ├── 📄 AnnouncementCard.tsx          # Reusable card component
│   ├── 📄 SearchBar.tsx                 # Dynamic search dengan animation
│   └── 📄 CategoryFilter.tsx            # Category pills filter
│
├── 📁 contexts/
│   └── 📄 AuthContext.tsx               # Auth provider (login, logout, state)
│
├── 📁 types/
│   ├── 📄 announcement.ts               # Announcement & Category interfaces
│   └── 📄 auth.ts                       # User, LoginCredentials, AuthResponse
│
├── 📁 public/
│   └── (static assets)
│
├── 📄 README.md                         # Main documentation
├── 📄 API_INTEGRATION.md                # API integration guide
└── 📄 package.json
```

---

## 🔄 User Flow Diagram

### **Public User Journey (No Login)**

```
┌─────────────────────────────────────────────────────────────┐
│                    USER VISITS WEBSITE                       │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │   Landing Page (/)     │
         │  ┌──────────────────┐  │
         │  │ • Hero Section   │  │
         │  │ • Search Bar     │  │
         │  │ • Category Filter│  │
         │  │ • Stats Cards    │  │
         │  │ • Pinned Posts   │  │
         │  │ • All Posts      │  │
         │  └──────────────────┘  │
         └─────────┬──────────────┘
                   │
       ┌───────────┴────────────┐
       │                        │
       ▼                        ▼
 [SEARCH/FILTER]          [CLICK CARD]
       │                        │
       ▼                        ▼
 Filter Results      ┌──────────────────────┐
       │             │ Detail Page          │
       │             │  announcement/[id]   │
       │             │ ┌──────────────────┐ │
       │             │ │ • Full Content   │ │
       │             │ │ • Author Info    │ │
       │             │ │ • Share Button   │ │
       │             │ │ • Bookmark       │ │
       │             │ │ • Print          │ │
       │             │ │ • Tags           │ │
       │             │ └──────────────────┘ │
       │             └──────────────────────┘
       │                        │
       └────────────┬───────────┘
                    │
                    ▼
              [BACK TO HOME]
```

---

### **Admin User Journey (With Login)**

```
┌─────────────────────────────────────────────────────────────┐
│              ADMIN VISITS /admin/dashboard                   │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
              ┌───────────────┐
              │ Authenticated?│
              └───┬───────┬───┘
                  │       │
             NO   │       │   YES
                  │       │
                  ▼       ▼
         ┌──────────────┐ ┌─────────────────────────────┐
         │ Login Page   │ │    Admin Dashboard          │
         │              │ │  ┌───────────────────────┐  │
         │  • Email     │ │  │ 📊 Stats Cards        │  │
         │  • Password  │ │  │ 📝 Quick Actions      │  │
         │  • Submit    │ │  │ 📈 Recent Activity    │  │
         └──────┬───────┘ │  └───────────────────────┘  │
                │         └──────────┬──────────────────┘
                │                    │
         ┌──────▼────────┐          │
         │ API: /login   │          │
         │ Save token    │──────┐   │
         │ to localStorage│      │   │
         └───────────────┘      │   │
                                │   │
         ┌──────────────────────┴───┴──────────────┐
         │         ADMIN SIDEBAR LAYOUT             │
         │  ┌────────────────────────────────────┐  │
         │  │ 🏠 Dashboard                       │  │
         │  │ 📢 Pengumuman                      │  │
         │  │ ┌────────────────────────────────┐│  │
         │  │ │ 👤 User Profile                ││  │
         │  │ │ 🚪 Logout Button               ││  │
         │  │ └────────────────────────────────┘│  │
         │  └────────────────────────────────────┘  │
         └──────────────┬───────────────────────────┘
                        │
         ┌──────────────┴────────────────┐
         │                               │
         ▼                               ▼
┌──────────────────┐          ┌──────────────────────┐
│   Dashboard      │          │  Manage Announcements│
│                  │          │  /admin/announcements│
│ • View Stats     │          │ ┌──────────────────┐ │
│ • Quick Create   │          │ │ • Search Bar     │ │
│ • Recent Activity│          │ │ • Table List     │ │
└──────────────────┘          │ │ • Pin/Unpin      │ │
                              │ │ • Edit Button    │ │
                              │ │ • Delete Button  │ │
                              │ └──────────────────┘ │
                              └────┬───────┬─────────┘
                                   │       │
                      ┌────────────┘       └──────────┐
                      │                               │
                      ▼                               ▼
            ┌──────────────────┐          ┌──────────────────┐
            │ Create New       │          │ Edit Existing    │
            │ /create          │          │ /edit/[id]       │
            │ ┌──────────────┐ │          │ ┌──────────────┐ │
            │ │ • Title      │ │          │ │ Pre-filled   │ │
            │ │ • Excerpt    │ │          │ │ Form Data    │ │
            │ │ • Content    │ │          │ │ from API     │ │
            │ │ • Category   │ │          │ │              │ │
            │ │ • Tags       │ │          │ │ • Update     │ │
            │ │ • Pin Toggle │ │          │ │ • Cancel     │ │
            │ │ • Publish    │ │          │ └──────────────┘ │
            │ └──────────────┘ │          └──────────────────┘
            └──────┬───────────┘
                   │
                   ▼
           ┌───────────────┐
           │ POST to API   │
           │ Redirect back │
           └───────────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  AUTHENTICATION SYSTEM                       │
└─────────────────────────────────────────────────────────────┘

   USER INPUT CREDENTIALS
          │
          ▼
┌──────────────────────┐
│  AuthContext.login() │
└──────────┬───────────┘
           │
           ▼
┌─────────────────────────────────┐
│  POST /api/auth/login           │
│  {                              │
│    email: "admin@example.com",  │
│    password: "password"         │
│  }                              │
└──────────┬──────────────────────┘
           │
           ▼
     ┌─────────┐
     │ Backend │
     │  Docker │
     └────┬────┘
          │
          ▼
┌─────────────────────────┐
│  Response:              │
│  {                      │
│    user: {...},         │
│    token: "JWT..."      │
│  }                      │
└──────────┬──────────────┘
           │
           ▼
┌─────────────────────────────┐
│  localStorage.setItem()     │
│  - Save 'token'             │
│  - Save 'user' JSON         │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────────┐
│  setUser(data.user)         │
│  (Update React State)       │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────────┐
│  router.push('/admin/dashboard')│
└─────────────────────────────┘


   PROTECTED ROUTE CHECK
          │
          ▼
┌──────────────────────────────┐
│  AdminLayout useEffect()     │
│  Check: isAuthenticated?     │
└──────────┬──────┬────────────┘
           │      │
      YES  │      │  NO
           │      │
           ▼      ▼
   ┌────────┐  ┌──────────────────┐
   │ Render │  │ router.push(     │
   │ Content│  │   '/admin/login')│
   └────────┘  └──────────────────┘
```

---

## 📡 API Call Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPONENT LIFECYCLE                       │
└─────────────────────────────────────────────────────────────┘

    Component Mount
          │
          ▼
    ┌──────────────┐
    │  useEffect() │
    └──────┬───────┘
           │
           ▼
    ┌──────────────────────────┐
    │  setIsLoading(true)      │
    └──────────┬───────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │  fetch(API_URL, {            │
    │    method: 'GET/POST/PUT',   │
    │    headers: {                │
    │      'Authorization':        │
    │        `Bearer ${token}`,    │
    │      'Content-Type':         │
    │        'application/json'    │
    │    },                        │
    │    body: JSON.stringify(...) │
    │  })                          │
    └──────────┬───────────────────┘
               │
               ▼
         ┌─────────┐
         │ Backend │
         │ (Docker)│
         └────┬────┘
              │
    ┌─────────┴─────────┐
    │                   │
    ▼                   ▼
┌─────────┐      ┌──────────┐
│ SUCCESS │      │  ERROR   │
│ 200 OK  │      │ 401/500  │
└────┬────┘      └─────┬────┘
     │                 │
     ▼                 ▼
┌─────────────┐  ┌────────────────┐
│ Parse JSON  │  │ Show Error Msg │
└──────┬──────┘  │ alert(...)     │
       │         └────────────────┘
       ▼
┌──────────────────┐
│ Update State     │
│ setData(json)    │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ setIsLoading(    │
│   false)         │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Re-render UI     │
│ with new data    │
└──────────────────┘
```

---

## 🎨 Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    APP COMPONENT TREE                        │
└─────────────────────────────────────────────────────────────┘

RootLayout (layout.tsx)
 │
 └─ AuthProvider (contexts/AuthContext.tsx)
     │
     ├─ PUBLIC PAGES
     │   │
     │   ├─ Header (components/Header.tsx)
     │   │
     │   ├─ HomePage (app/page.tsx)
     │   │   ├─ SearchBar (components/SearchBar.tsx)
     │   │   ├─ CategoryFilter (components/CategoryFilter.tsx)
     │   │   └─ AnnouncementCard[] (components/AnnouncementCard.tsx)
     │   │
     │   └─ DetailPage (app/announcement/[id]/page.tsx)
     │       └─ Header
     │
     └─ ADMIN PAGES
         │
         └─ AdminLayout (app/admin/layout.tsx)
             ├─ Sidebar Navigation
             │   ├─ Logo
             │   ├─ Nav Links
             │   └─ User Profile + Logout
             │
             └─ Main Content
                 ├─ LoginPage (app/admin/login/page.tsx)
                 ├─ Dashboard (app/admin/dashboard/page.tsx)
                 ├─ ManageAnnouncements (app/admin/announcements/page.tsx)
                 ├─ CreateForm (app/admin/announcements/create/page.tsx)
                 └─ EditForm (app/admin/announcements/edit/[id]/page.tsx)
```

---

## 🗄️ State Management

```
┌─────────────────────────────────────────────────────────────┐
│                    STATE ARCHITECTURE                        │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│  AuthContext (Global State)                             │
│  ┌────────────────────────────────────────────────────┐ │
│  │  • user: User | null                               │ │
│  │  • isLoading: boolean                              │ │
│  │  • isAuthenticated: boolean                        │ │
│  │  • login(credentials)                              │ │
│  │  • logout()                                        │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
                            │
         ┌──────────────────┼──────────────────┐
         │                  │                  │
         ▼                  ▼                  ▼
┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│ Public Pages   │  │ Admin Layout   │  │ Login Page     │
│ (Read Only)    │  │ (Auth Guard)   │  │ (Call login()) │
└────────────────┘  └────────────────┘  └────────────────┘


┌──────────────────────────────────────────────────────────┐
│  Component Local State (useState)                        │
│  ┌────────────────────────────────────────────────────┐ │
│  │  HomePage:                                         │ │
│  │    • announcements: Announcement[]                 │ │
│  │    • filteredAnnouncements: Announcement[]         │ │
│  │    • selectedCategory: string                      │ │
│  │    • searchQuery: string                           │ │
│  │  ──────────────────────────────────────────────── │ │
│  │  ManageAnnouncements:                              │ │
│  │    • announcements: Announcement[]                 │ │
│  │    • searchQuery: string                           │ │
│  │  ──────────────────────────────────────────────── │ │
│  │  CreateForm / EditForm:                            │ │
│  │    • formData: {...}                               │ │
│  │    • isLoading: boolean                            │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────┐
│  Persistent State (localStorage)                         │
│  ┌────────────────────────────────────────────────────┐ │
│  │  • 'token': string (JWT)                           │ │
│  │  • 'user': JSON string (User object)               │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 📋 Key Features Map

| Feature | Component/File | API Endpoint |
|---------|---------------|--------------|
| 🌐 Public Landing | `app/page.tsx` | `GET /api/announcements` |
| 🔍 Search | `components/SearchBar.tsx` | (Client-side filter) |
| 🏷️ Category Filter | `components/CategoryFilter.tsx` | (Client-side filter) |
| 📄 Detail View | `app/announcement/[id]/page.tsx` | `GET /api/announcements/:id` |
| 🔐 Admin Login | `app/admin/login/page.tsx` | `POST /api/auth/login` |
| 📊 Dashboard | `app/admin/dashboard/page.tsx` | `GET /api/admin/stats` |
| 📋 Manage List | `app/admin/announcements/page.tsx` | `GET /api/admin/announcements` |
| ➕ Create | `app/admin/announcements/create/page.tsx` | `POST /api/admin/announcements` |
| ✏️ Edit | `app/admin/announcements/edit/[id]/page.tsx` | `PUT /api/admin/announcements/:id` |
| 🗑️ Delete | (Button in manage page) | `DELETE /api/admin/announcements/:id` |
| 📌 Pin/Unpin | (Button in manage page) | `PATCH /api/admin/announcements/:id/pin` |

---

**Legend:**
- 🌐 = Public (No auth required)
- 🔐 = Protected (Auth required)
- 🔓 = Open (but part of admin flow)
