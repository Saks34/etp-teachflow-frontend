# 🎓 TeachFlow Frontend - ETP Vertical 1

> A modern, offline-first, Progressive Web App (PWA) for the TeachFlow EdTech platform built with React 18, Vite, Tailwind CSS, and Redux Toolkit.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Key Components](#-key-components)
- [State Management](#-state-management)
- [Routing & RBAC](#-routing--rbac)
- [Offline Capabilities](#-offline-capabilities)
- [Environment Variables](#-environment-variables)

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18+ |
| **Build Tool** | Vite |
| **Language** | JavaScript (ES6+) |
| **Styling** | Tailwind CSS (Mobile-First) |
| **State Management** | Redux Toolkit + RTK Query |
| **Routing** | React Router v6 |
| **PWA** | vite-plugin-pwa |
| **PDF Viewer** | react-pdf |
| **Video Player** | react-player (YouTube) |
| **Drag & Drop** | @dnd-kit/core |
| **Real-time** | Socket.io Client |

## ✨ Features

### 🔐 Authentication & RBAC
- Role-based access control for 5 user types:
  - `SUPER_ADMIN`: Platform administrator
  - `INSTITUTION_ADMIN`: Manage institution
  - `TEACHER`: Create classes, assign tasks
  - `STUDENT`: Attend classes, complete tasks
  - `PARENT`: Monitor child's progress
- Protected routes with automatic redirects
- Persistent authentication (Redux Persist)

### 🎥 Live Class Player
- YouTube video integration with `react-player`
- **Data Saver Mode**: 
  - Hides video player (audio continues)
  - Forces low quality (240p/144p)
  - Reduces bandwidth by ~80%
- **Smart Attendance**:
  - Heartbeat ping every 60 seconds
  - Only active when video is **playing** (not paused)
  - Backend tracks attendance automatically

### 📄 Secure PDF Viewer
- Copy-protection security features:
  - ✅ Right-click disabled
  - ✅ Text selection blocked (transparent overlay)
  - ✅ Download/Print buttons hidden
  - ✅ Text & annotation layers disabled
- Zoom controls (50% - 300%)
- Page navigation

### 📋 Dual-View Kanban Board
- **Teacher View**:
  - Can drag all tasks (assigned + personal)
  - Assign tasks to entire batch
  - Full control over task status
- **Student View**:
  - Can drag **only personal** tasks
  - Assigned tasks are **locked** (read-only)
  - Visual indicators for task types
- Built with `@dnd-kit/core` (lightweight, accessible)
- Columns: To Do → In Progress → Done

### 📱 PWA & Offline-First
- Service worker with auto-update
- **Offline Access**:
  - Timetable cached in localStorage
  - Task list persisted
  - Authentication state saved
- Works without internet for:
  - "What class is next?"
  - "My homework list"

## 📁 Project Structure

```
src/
├── app/                    # Redux store configuration
├── features/               # Feature-sliced architecture
│   ├── auth/              # Login, Register, authSlice
│   ├── classroom/         # LiveClassPlayer, Whiteboard, Chat
│   ├── resources/         # SecurePDFViewer, Notes
│   ├── tasks/             # Kanban TaskBoard
│   └── dashboard/         # Main dashboard
├── services/              # API (RTK Query) & Socket.io
├── components/            # Reusable components (ProtectedRoute)
├── layouts/               # Layout wrappers
├── AppRoutes.jsx          # Route definitions
├── App.jsx                # Root component
└── main.jsx               # Entry point
```

For detailed structure, see [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md).

## 🔑 Key Components

### 1. `store.js` - Redux Configuration
```javascript
// RTK Query + Redux Persist setup
// Persists: auth state, timetable, tasks
// Middleware: API caching, serialization check
```

### 2. `AppRoutes.jsx` - Role-Based Routing
```javascript
// Protected routes by role
// Example: /classroom → TEACHER, STUDENT only
// Unauthorized users → /unauthorized
```

### 3. `LiveClassPlayer.jsx` - Video Player
```javascript
// Features:
// - Data Saver toggle (audio-only mode)
// - 60s attendance heartbeat
// - YouTube Player API integration
```

### 4. `TaskBoard.jsx` - Kanban Board
```javascript
// Features:
// - Dual-view logic (teacher vs student)
// - Drag-and-drop with @dnd-kit
// - Locked tasks for students (assigned tasks)
```

### 5. `SecurePDFViewer.jsx` - Protected PDF
```javascript
// Security:
// - Transparent overlay (z-index: 50)
// - Right-click prevention
// - Text/annotation layers disabled
```

## 🗂️ State Management

### Redux Slices

#### `authSlice.js`
```javascript
{
  user: { id, name, email, role },
  token: "JWT_TOKEN",
  isAuthenticated: true,
  role: "STUDENT"
}
```

### RTK Query API
```javascript
// Base URL: /api
// Auto-injects JWT token in headers
// Tag Types: User, Classroom, Task, Resource, Timetable
```

## 🛣️ Routing & RBAC

| Route | Allowed Roles | Component |
|-------|--------------|-----------|
| `/login` | Public | `Login` |
| `/` | All Roles | `Dashboard` |
| `/classroom` | TEACHER, STUDENT | `LiveClassPlayer` |
| `/tasks` | TEACHER, STUDENT | `TaskBoard` |
| `/unauthorized` | Public | `Unauthorized` |

### Protected Route Example
```jsx
<ProtectedRoute allowedRoles={['TEACHER', 'STUDENT']}>
  <LiveClassPlayer />
</ProtectedRoute>
```

## 📴 Offline Capabilities

### What Works Offline?
- ✅ Timetable (shows next class)
- ✅ Task list (homework/assignments)
- ✅ User profile & settings
- ✅ Authentication state

### How It Works
1. **Redux Persist**: Saves auth, timetable, tasks to `localStorage`
2. **Service Worker**: Caches static assets (HTML, CSS, JS)
3. **RTK Query**: Caches API responses in memory

### Enable Offline Mode
```javascript
// vite.config.js - PWA plugin configured
// No action needed, works automatically!
```

## 🌐 Environment Variables

Create `.env` in project root:

```env
# Backend API
VITE_API_BASE_URL=http://localhost:5000/api

# Socket.io Server
VITE_SOCKET_URL=http://localhost:5000
```

For production, change to your deployed backend URL.

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn
- Backend server running (see `../backend`)

### Step-by-Step

1. **Clone & Install**
   ```bash
   cd frontend
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your backend URL
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Opens at: `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   # Output: dist/ folder
   ```

5. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🎨 Tailwind Customization

### Custom Colors
```javascript
// tailwind.config.js
primary: {
  500: '#0ea5e9', // Sky blue
  600: '#0284c7',
}
secondary: {
  500: '#8b5cf6', // Purple
  600: '#7c3aed',
}
```

### Utility Classes
```css
/* Glassmorphism */
.glass-panel {
  @apply bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl;
}
```

## 🧪 Testing (TO-DO)

```bash
# Unit tests (Vitest)
npm run test

# E2E tests (Playwright)
npm run test:e2e
```

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel deploy
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual (Nginx)
```bash
npm run build
# Serve dist/ folder with any static server
```

## 🔜 Roadmap

- [ ] Complete authentication UI (Login/Register forms)
- [ ] Real-time chat (Socket.io integration)
- [ ] Interactive whiteboard (Canvas API)
- [ ] Timetable page with calendar view
- [ ] Attendance report for students
- [ ] Push notifications (PWA)
- [ ] Dark mode toggle
- [ ] Multi-language support (i18n)

## 📄 License

Part of the **ETP EdTech Ecosystem** by [Your Organization].

## 🤝 Contributing

See backend monolith for contribution guidelines.

---

**Built with ❤️ by the ETP Team**
