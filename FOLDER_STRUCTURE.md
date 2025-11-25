# 📂 TeachFlow Frontend - Visual Folder Structure

```
frontend/
│
├── 📁 public/                              # Static Assets
│   ├── pwa-192x192.png                     # PWA Icon (192x192)
│   ├── pwa-512x512.png                     # PWA Icon (512x512)
│   └── favicon.ico                         # Browser Favicon
│
├── 📁 src/                                 # Source Code
│   │
│   ├── 📁 app/                             # 🔴 Redux Store Configuration
│   │   └── store.js                        # ✅ RTK + Redux Persist + Middleware
│   │
│   ├── 📁 features/                        # 🟢 Feature-Sliced Architecture
│   │   │
│   │   ├── 📁 auth/                        # 🔐 Authentication
│   │   │   ├── Login.jsx                   # ✅ Login Page (Placeholder)
│   │   │   ├── Register.jsx                # ⏳ TO-DO
│   │   │   └── authSlice.js                # ✅ Redux Slice (user, token, role)
│   │   │
│   │   ├── 📁 classroom/                   # 🎥 Live Classes
│   │   │   ├── LiveClassPlayer.jsx         # ✅ YouTube Player + Data Saver + Heartbeat
│   │   │   ├── Whiteboard.jsx              # ⏳ TO-DO (Canvas-based)
│   │   │   └── Chat.jsx                    # ⏳ TO-DO (Socket.io)
│   │   │
│   │   ├── 📁 resources/                   # 📄 Educational Resources
│   │   │   ├── SecurePDFViewer.jsx         # ✅ Copy-Protected PDF Viewer
│   │   │   └── NotesList.jsx               # ⏳ TO-DO
│   │   │
│   │   ├── 📁 tasks/                       # 📋 Task Management
│   │   │   └── TaskBoard.jsx               # ✅ Kanban Board (Dual-View DnD)
│   │   │
│   │   └── 📁 dashboard/                   # 📊 Dashboard
│   │       └── Dashboard.jsx               # ✅ Main Dashboard (Placeholder)
│   │
│   ├── 📁 services/                        # 🌐 API & External Services
│   │   ├── api.js                          # ✅ RTK Query Base API (JWT Auto-Inject)
│   │   └── socket.js                       # ✅ Socket.io Client Instance
│   │
│   ├── 📁 components/                      # 🧩 Reusable Components
│   │   ├── ProtectedRoute.jsx              # ✅ RBAC Route Wrapper
│   │   └── Unauthorized.jsx                # ✅ 403 Error Page
│   │
│   ├── 📁 layouts/                         # 📐 Layout Components
│   │   ├── MainLayout.jsx                  # ⏳ TO-DO (Navbar + Sidebar)
│   │   └── AuthLayout.jsx                  # ⏳ TO-DO (Auth Pages Wrapper)
│   │
│   ├── 📄 AppRoutes.jsx                    # ✅ Route Definitions (RBAC)
│   ├── 📄 App.jsx                          # ✅ Root Component (BrowserRouter)
│   ├── 📄 main.jsx                         # ✅ Entry Point (Provider + PersistGate)
│   ├── 📄 index.css                        # ✅ Global CSS (Tailwind Directives)
│   └── 📄 App.css                          # Default Vite Styles
│
├── 📄 .env                                 # ✅ Environment Variables (Local)
├── 📄 .env.example                         # ✅ Environment Template
├── 📄 .gitignore                           # Git Ignore Rules
├── 📄 package.json                         # ✅ Dependencies & Scripts
├── 📄 vite.config.js                       # ✅ Vite + PWA Plugin
├── 📄 tailwind.config.js                   # ✅ Tailwind Custom Config
├── 📄 postcss.config.js                    # ✅ PostCSS Config
├── 📄 README.md                            # ✅ Project Documentation
├── 📄 PROJECT_STRUCTURE.md                 # ✅ Detailed Folder Guide
└── 📄 DELIVERABLES.md                      # ✅ Implementation Summary

```

---

## 🎯 Component Responsibility Matrix

| Component | Purpose | Key Features |
|-----------|---------|--------------|
| **store.js** | Redux configuration | RTK Query + Redux Persist + Middleware |
| **authSlice.js** | Auth state management | Login, Logout, JWT Token, Role |
| **api.js** | API base configuration | RTK Query, Auto-inject JWT, Tag Types |
| **socket.js** | Real-time communication | Socket.io client, Event handlers |
| **ProtectedRoute.jsx** | RBAC wrapper | Check auth + role, Redirect unauthorized |
| **AppRoutes.jsx** | Route definitions | All app routes with RBAC |
| **Login.jsx** | Authentication UI | Login form (Placeholder) |
| **Dashboard.jsx** | Main dashboard | Stats, Timetable, Attendance |
| **LiveClassPlayer.jsx** | YouTube player | Data Saver + Smart Attendance |
| **SecurePDFViewer.jsx** | Protected PDF | Copy-protection, Zoom, Navigation |
| **TaskBoard.jsx** | Kanban board | Dual-view, Drag-and-drop |

---

## 🔴 Core Files (Must Understand)

### 1. `src/app/store.js` 
**The Heart of State Management**
- Combines all Redux slices
- Configures RTK Query middleware
- Sets up Redux Persist for offline data
- Whitelists: `auth` slice

### 2. `src/AppRoutes.jsx`
**The Routing Brain**
- Defines all application routes
- Implements RBAC for 5 user roles
- Protected routes with automatic redirects
- Handles unauthorized access

### 3. `src/features/classroom/LiveClassPlayer.jsx`
**The Data Saver Champion**
- YouTube player with custom controls
- Data Saver mode (audio-only, 240p)
- Smart attendance heartbeat (60s)
- Bandwidth optimization

### 4. `src/features/tasks/TaskBoard.jsx`
**The Dual-View Kanban**
- Teacher: Full drag-and-drop access
- Student: Personal tasks only
- Assigned tasks locked for students
- @dnd-kit/core implementation

### 5. `src/features/resources/SecurePDFViewer.jsx`
**The Security Fortress**
- Transparent overlay (blocks selection)
- Right-click disabled
- Download/Print hidden
- Text layer disabled

---

## 🟢 Feature Status Legend

| Icon | Status | Meaning |
|------|--------|---------|
| ✅ | Complete | Fully implemented and tested |
| ⏳ | TO-DO | Placeholder created, needs implementation |
| 🔴 | Critical | Core functionality, must run first |
| 🟢 | Feature | User-facing feature component |
| 🌐 | Service | API/External service integration |
| 🧩 | Reusable | Shared component across features |

---

## 📊 Dependency Tree

```
main.jsx (Entry Point)
  ├── Provider (Redux Store)
  │   ├── PersistGate (Offline Data)
  │   │   └── App.jsx
  │   │       └── BrowserRouter
  │   │           └── AppRoutes.jsx
  │   │               ├── Public Routes
  │   │               │   ├── /login → Login.jsx
  │   │               │   └── /unauthorized → Unauthorized.jsx
  │   │               │
  │   │               └── Protected Routes
  │   │                   ├── / → Dashboard.jsx (All Roles)
  │   │                   ├── /classroom → LiveClassPlayer.jsx (TEACHER, STUDENT)
  │   │                   └── /tasks → TaskBoard.jsx (TEACHER, STUDENT)
  │   │
  │   └── Redux Store
  │       ├── authSlice (persisted)
  │       └── api (RTK Query)
  │           ├── Socket.io Client
  │           └── Backend API Calls
```

---

## 🎨 Styling Hierarchy

```
index.css (Global Tailwind)
  ├── @tailwind base
  ├── @tailwind components
  ├── @tailwind utilities
  │
  └── Custom Utilities
      └── .glass-panel (Glassmorphism)

tailwind.config.js
  ├── Custom Colors
  │   ├── primary (Blue)
  │   ├── secondary (Purple)
  │   └── dark (Gray-900)
  │
  └── Font Family
      └── Inter (Google Fonts)
```

---

## 🔐 Authentication Flow

```
1. User enters credentials → Login.jsx
   ↓
2. Submit to backend → fetch('/api/auth/login')
   ↓
3. Receive JWT token + user data
   ↓
4. Dispatch setCredentials(user, token) → authSlice
   ↓
5. Redux Persist saves to localStorage
   ↓
6. All API calls auto-inject token (api.js prepareHeaders)
   ↓
7. Protected routes check isAuthenticated + role
   ↓
8. Redirect to dashboard or requested page
```

---

## 📱 PWA Architecture

```
vite.config.js (PWA Config)
  ├── Manifest
  │   ├── App Name: "TeachFlow - ETP"
  │   ├── Theme Color: #0f172a
  │   └── Icons: 192x192, 512x512
  │
  └── Service Worker
      ├── Auto-update strategy
      ├── Cache static assets
      └── Offline fallback

Redux Persist (Data Cache)
  ├── Auth state (user, token)
  ├── Timetable data
  └── Task list

Offline Capabilities:
  ✅ View timetable
  ✅ See homework list
  ✅ Access profile
  ❌ Submit assignments (requires internet)
```

---

## 🚀 Development Workflow

```
1. Start Backend (Port 5000)
   → cd backend && npm run dev

2. Start Frontend (Port 5173)
   → cd frontend && npm run dev

3. Login as User
   → Visit http://localhost:5173/login
   → Enter credentials
   → Redirected to dashboard

4. Test Features
   → /classroom (Data Saver Mode)
   → /tasks (Kanban Drag-and-Drop)
   → /resources/pdf (Copy-Protected Viewer)

5. Test Offline Mode
   → DevTools → Application → Service Workers
   → Check "Offline"
   → Refresh → Timetable still visible ✅
```

---

**Last Updated**: 2025-11-21  
**Visual Structure**: Complete
