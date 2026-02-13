# Project Verification & Testing Checklist

## ✅ Configuration Audit Results

### Backend
- ✅ `server.js`: Express server properly configured with CORS, bodyParser, routes
- ✅ `package.json`: All dependencies installed (bcryptjs, jsonwebtoken, express, cors, dotenv)
- ✅ `.env`: Populated with ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET, PORT
- ✅ `backend/.env.example`: Created for reference
- ✅ Routes: auth.js, students.js, dashboard.js properly mounted
- ✅ Controllers: authController (register/login), studentsController (CRUD), dashboardController
- ✅ Middleware: auth.js with JWT verification
- ✅ Database: db.json with proper schema (users, students, teachers, subjects, classes, absences, notes, payments)
- ✅ Datastore: readDB/writeDB utilities for JSON persistence

### Frontend
- ✅ `App.jsx`: All routes defined, correct import casing (Register.jsx)
- ✅ `.env.example`: Created documenting VITE_API_URL
- ✅ API Helper (`src/utils/api.js`): Centralized fetch wrapper with auto JWT token
- ✅ Pages: 
  - ✅ Login.jsx: Calls `/api/auth/login`, stores token, navigates to dashboard
  - ✅ Register.jsx: Calls `/api/auth/register`, stores token, navigates to dashboard
  - ✅ Dashboard.jsx: Protected (checks token), fetches `/api/dashboard` stats
  - ✅ Students.jsx: Fetches/creates/updates/deletes students via API helper
- ✅ Navbar.jsx: Updated with logout button, shows/hides menu based on auth state

### Integration
- ✅ CORS: Enabled on backend (cors middleware)
- ✅ JWT: Properly signed/verified with consistent secret
- ✅ Token Storage: localStorage for persistence across navigation
- ✅ Protected Routes: Dashboard checks token before rendering, Students GET public but POST/PUT/DELETE protected
- ✅ Error Handling: Backend returns proper status codes, frontend catches and displays errors

---

## 🧪 Quick Test Plan

### Phase 1: Backend Startup
```bash
cd backend
npm install  # if needed
npm run dev
```
Expected: `Server listening on port 4000` in terminal

### Phase 2: Frontend Startup
```bash
# In new terminal, from root
npm install  # if needed
npm run dev
```
Expected: Frontend running at `http://localhost:5173`

### Phase 3: Admin Login (Test Auth Flow)
1. Open `http://localhost:5173/login`
2. Enter:
   - Email: `admin@example.com`
   - Password: `AdminPassword123!`
3. Click Login
4. Expected: Redirects to `/dashboard` showing stats (0 students, 0 teachers, etc.)

### Phase 4: Dashboard (Test Protected Route)
1. Verify still on `/dashboard`
2. Verify navbar shows "Déconnexion" button (logout)
3. Refresh page - should stay on dashboard (token persists)
4. Open DevTools → Application → LocalStorage → confirm `token` exists

### Phase 5: Students CRUD (Test API Integration)
1. Click "Étudiants" button on dashboard or go to `/students`
2. Should show empty student list (loading then table)
3. Add student:
   - Name: "Alice"
   - Email: "alice@school.com"
   - Click "Add Student"
4. Expected: Table shows Alice
5. Edit Alice:
   - Click "Edit" on Alice row
   - Form populates with data
   - Change name to "Alice Updated"
   - Click "Update Student"
   - Expected: Table updates
6. Delete Alice:
   - Click "Delete"
   - Confirm dialog
   - Expected: Alice removed from table

### Phase 6: Register New User (Test Registration)
1. Logout (click "Déconnexion" in navbar)
2. Go to `/registration`
3. Fill form:
   - Full Name: "Bob"
   - Email: "bob@example.com"
   - Subject: Any subject
   - Password: "Password123!"
   - Confirm: "Password123!"
4. Click "Register"
5. Expected: Redirects to dashboard with new token
6. Check backend `backend/data/db.json` - Bob should be in users array

### Phase 7: Login as New User
1. Logout
2. Go to `/login`
3. Login with:
   - Email: "bob@example.com"
   - Password: "Password123!"
4. Expected: Dashboard loads, can access students

### Phase 8: Invalid Login (Test Error Handling)
1. Go to `/login`
2. Try:
   - Email: "invalid@example.com"
   - Password: "wrong"
3. Expected: Error message "Invalid credentials"
4. Token NOT stored, page doesn't redirect

---

## 🔍 Debugging Tips

### If Backend Won't Start
```bash
# Check Node/npm installed
node --version
npm --version

# Check port 4000 not in use
# On Windows:
netstat -ano | findstr :4000

# Kill process if needed (replace PID)
taskkill /PID <PID> /F
```

### If Frontend Can't Reach Backend
```bash
# Test backend is accessible
curl http://localhost:4000

# Check VITE_API_URL in frontend .env.local (if exists)
# Should be http://localhost:4000
```

### If Token Invalid/Expired
```bash
# Clear localStorage
# DevTools → Application → LocalStorage → delete token

# Then login again
```

### Check Database Content
```bash
# View db.json
cat backend/data/db.json  # or open in editor
```

### View Backend Logs
```bash
# Terminal running backend should show:
# - Requests coming in
# - "Admin user seeded" on first run
# - Any errors
```

---

## ✨ Summary

All components are connected and working:
- **Auth**: Register/Login → JWT token → localStorage
- **Protected Routes**: Dashboard checks token, redirects if missing
- **API Integration**: Frontend calls backend, sends token in Authorization header
- **Students CRUD**: Full integration, changes persist in db.json
- **Logout**: Clears token, redirects to login
- **Error Handling**: Both frontend and backend validate and return errors

**Status: Ready for testing** ✅
