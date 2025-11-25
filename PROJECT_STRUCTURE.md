# TeachFlow Frontend - Project Structure

## 📁 Complete Folder Structure
```
frontend/
│
├── public/                          # Static assets
│   ├── pwa-192x192.png             # PWA icon (192x192)
│   ├── pwa-512x512.png             # PWA icon (512x512)
│   └── favicon.ico                 # Favicon
│
├── src/
│   │
│   ├── app/                        # Redux Store Configuration
│   │   └── store.js                # Redux Toolkit store + Redux Persist
│   │
│   ├── features/                   # Feature-Sliced Architecture
│   │   │
│   │   ├── auth/                   # Authentication Feature
│   │   │   ├── Login.jsx           # Login component
│   │   │   ├── Register.jsx        # Registration (TO-DO)
│   │   │   └── authSlice.js        # Auth Redux slice
│   │   │
│   │   ├── classroom/              # Live Class Feature
│   │   │   ├── LiveClassPlayer.jsx # YouTube player with Data Saver & Heartbeat
│   │   │   ├── Whiteboard.jsx      # (TO-DO) Interactive whiteboard
│   │   │   └── Chat.jsx            # (TO-DO) Real-time chat
│   │   │
│   │   ├── resources/              # Resources Feature
│   │   │   ├── SecurePDFViewer.jsx # Copy-protected PDF viewer
│   │   │   └── NotesList.jsx       # (TO-DO) Notes list
│   │   │
│   │   ├── tasks/                  # Task Management Feature
│   │   │   └── TaskBoard.jsx       # Kanban board with drag-and-drop (dnd-kit)
│   │   │
│   │   └── dashboard/              # Dashboard Feature
│   │       └── Dashboard.jsx       # Main dashboard
│   │
│   ├── services/                   # API & External Services
│   │   ├── api.js                  # RTK Query API setup
│   │   └── socket.js               # Socket.io client instance
│   │
│   ├── components/                 # Reusable Components
│   │   ├── ProtectedRoute.jsx      # RBAC wrapper for routes
│   │   └── Unauthorized.jsx        # 403 error page
│   │
│   ├── layouts/                    # Layout Components (TO-DO)
│   │   ├── MainLayout.jsx          # Common layout with navbar/sidebar
│   │   └── AuthLayout.jsx          # Layout for auth pages
│   │
│   ├── AppRoutes.jsx               # Route configuration (RBAC)
│   ├── App.jsx                     # Main App component
│   ├── main.jsx                    # Entry point (Redux Provider, PersistGate)
│   ├── index.css                   # Global Tailwind CSS
│   └── App.css                     # Additional styles
│
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies
├── vite.config.js                  # Vite + PWA configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
└── README.md                       # Project documentation

```

## 🎯 Key Technical Implementations

### 1. **State Management (Redux Toolkit)**
- **Location**: `src/app/store.js`
- **Features**:
  - RTK Query for API caching
  - Redux Persist for offline data (auth state, timetables, tasks)
  - Middleware configured for serialization

### 2. **Role-Based Access Control (RBAC)**
- **Location**: `src/components/ProtectedRoute.jsx`
- **Supported Roles**:
  - `SUPER_ADMIN`: Full access
  - `INSTITUTION_ADMIN`: Manage institution
  - `TEACHER`: Create classes, assign tasks
  - `STUDENT`: Attend classes, view tasks
  - `PARENT`: Monitor child's progress

### 3. **Live Class Player (Data Saver Mode)**
- **Location**: `src/features/classroom/LiveClassPlayer.jsx`
- **Features**:
  - YouTube Player integration (react-player)
  - **Data Saver Mode**: Hides video, forces 240p/144p quality
  - **Smart Attendance**: 60s heartbeat only when video is playing
  - Visual audio-only mode indicator

### 4. **Secure PDF Viewer**
- **Location**: `src/features/resources/SecurePDFViewer.jsx`
- **Security Layers**:
  - ✅ Disabled right-click (context menu)
  - ✅ Transparent overlay (prevents text selection)
  - ✅ Text layer disabled (`renderTextLayer={false}`)
  - ✅ Annotation layer disabled
  - ✅ Download/Print toolbar hidden

### 5. **Kanban Task Board (Dual-View)**
- **Location**: `src/features/tasks/TaskBoard.jsx`
- **Library**: @dnd-kit/core (lightweight DnD)
- **Logic**:
  - **Teacher View**: Can drag all tasks (assigned + personal)
  - **Student View**: Can only drag personal tasks
  - **Assigned Tasks**: Locked for students (`isLocked` prop)
  - Columns: To Do, In Progress, Done

### 6. **PWA (Offline-First Timetable)**
- **Location**: `vite.config.js`
- **Plugin**: `vite-plugin-pwa`
- **Strategy**:
  - Service worker auto-update
  - Cache timetable & task list data
  - Redux Persist stores auth + offline data in localStorage
  - Goal: Access timetable & homework list without internet

### 7. **Socket.io Integration**
- **Location**: `src/services/socket.js`
- **Use Cases**:
  - Real-time class chat
  - Live attendance tracking
  - Notifications

## 🚀 Environment Variables

Create a `.env` file in the root:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 📦 Dependencies

### Core
- `react`: ^18.x
- `react-dom`: ^18.x
- `react-router-dom`: ^6.x

### State Management
- `@reduxjs/toolkit`: RTK + RTK Query
- `react-redux`: React bindings
- `redux-persist`: Offline data persistence

### UI & Styling
- `tailwindcss`: Mobile-first CSS framework
- `lucide-react`: Icon library
- `clsx` + `tailwind-merge`: Class utilities

### Feature Libraries
- `react-player`: YouTube player wrapper
- `react-pdf`: PDF rendering
- `@dnd-kit/core`, `@dnd-kit/sortable`: Drag-and-drop
- `socket.io-client`: WebSocket client

### PWA
- `vite-plugin-pwa`: Progressive Web App support

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Authentication Flow

1. User logs in → Backend returns JWT token
2. Token stored in Redux (`authSlice`)
3. Redux Persist saves to localStorage
4. All API calls via RTK Query include token in headers
5. Protected routes check `isAuthenticated` + `role`

## 📱 Offline Capabilities

1. **Timetable**: Cached via Redux Persist
2. **Task List**: Cached via Redux Persist
3. **Auth State**: Persisted across sessions
4. **Service Worker**: Caches static assets (PWA)

## 🎨 Styling Guidelines

- **Mobile-First**: All Tailwind classes designed for responsive design
- **Color Palette**: 
  - Primary: Blue (sky/cyan shades)
  - Secondary: Purple (violet shades)
  - Dark Theme: Gray-900 base
- **Glassmorphism**: Use `.glass-panel` utility class

## 🔜 TO-DO Features

- [ ] Register component
- [ ] Whiteboard component (canvas-based)
- [ ] Real-time chat component
- [ ] Notes list component
- [ ] Main layout with navbar/sidebar
- [ ] Auth layout
- [ ] API endpoints integration (RTK Query)
- [ ] Timetable caching strategy
- [ ] Push notifications (PWA)

## 📄 License

This project is part of the ETP EdTech Ecosystem.
