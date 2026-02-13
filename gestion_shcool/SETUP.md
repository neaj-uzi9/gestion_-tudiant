# School Management System - Setup & Integration Guide

## Project Structure

```
gestion_shcool/
├── backend/              # Node.js/Express API
│   ├── .env              # Environment variables (create from .env.example)
│   ├── .env.example      # Template for backend env vars
│   ├── server.js         # Express server entry point
│   ├── package.json      # Backend dependencies
│   ├── controller/       # Business logic (auth, students, dashboard)
│   ├── routes/           # API routes (auth, students, dashboard)
│   ├── middlewares/      # JWT authentication middleware
│   ├── utils/            # Helper functions (datastore)
│   └── data/             # JSON database file
├── src/                  # React frontend
│   ├── App.jsx           # Main app with routes
│   ├── Pages/            # Page components
│   ├── Components/       # Reusable components (Navbar)
│   ├── utils/api.js      # API helper (centralized fetch calls)
│   └── css/input.css     # Tailwind CSS entry
├── .env.example          # Frontend env template
└── package.json          # Frontend dependencies
```

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update values:
```
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=AdminPassword123!
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=4000
```

Start the backend:
```bash
npm run dev
```

Backend runs at `http://localhost:4000`

### 2. Frontend Setup

```bash
npm install
```

Create `.env.local` (optional, if using non-standard API URL):
```
VITE_API_URL=http://localhost:4000
```

Start the frontend:
```bash
npm run dev
```

Frontend runs at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (name, email, password)
- `POST /api/auth/login` - Login (email, password) → returns token

### Dashboard (Protected)
- `GET /api/dashboard` - Get dashboard stats (requires token)

### Students (Protected for POST/PUT/DELETE)
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create student (requires auth)
- `PUT /api/students/:id` - Update student (requires auth)
- `DELETE /api/students/:id` - Delete student (requires auth)

## Authentication Flow

1. **Register** (`/register` page)
   - Fill form → `POST /api/auth/register`
   - Backend hashes password (bcrypt) and stores in `db.json`
   - Returns JWT token → stored in `localStorage`
   - Redirect to `/dashboard`

2. **Login** (`/login` page)
   - Enter email/password → `POST /api/auth/login`
   - Backend verifies credentials and returns JWT
   - Token stored in `localStorage`
   - Redirect to `/dashboard`

3. **Protected Routes**
   - All requests to protected endpoints include `Authorization: Bearer <token>` header
   - Backend middleware verifies JWT signature
   - Invalid/missing token → 401 Unauthorized

4. **Logout** (Navbar)
   - Click logout button → remove token from `localStorage`
   - Redirect to `/login`

## Frontend-Backend Connection

### API Helper (`src/utils/api.js`)
- Centralized fetch wrapper
- Automatically attaches JWT token from `localStorage`
- Default API base: `http://localhost:4000` (configurable via `VITE_API_URL`)

### Usage Examples

```javascript
import api from '../utils/api';

// Register
api.auth.register({ name: 'John', email: 'john@example.com', password: '123' });

// Login
api.auth.login({ email: 'john@example.com', password: '123' });

// Get students
api.students.list();

// Create student
api.students.create({ name: 'Alice', email: 'alice@school.com' });

// Update student
api.students.update(123, { name: 'Alice Updated' });

// Delete student
api.students.remove(123);

// Get dashboard stats
api.dashboard();
```

## Testing Workflow

### Admin Login
1. Start backend (`npm run dev`)
2. Start frontend (`npm run dev`)
3. Go to `http://localhost:5173/login`
4. Enter admin credentials (from `.env`):
   - Email: `admin@example.com`
   - Password: `AdminPassword123!`
5. Should redirect to dashboard showing stats

### Create Student
1. After login, go to `/students`
2. Fill "Student Name" and "Student Email"
3. Click "Add Student"
4. Student should appear in list (fetched from backend)
5. Can edit/delete student

### Register New User
1. Go to `http://localhost:5173/registration`
2. Fill form and submit
3. New user created in `backend/data/db.json`
4. Redirected to dashboard

## Troubleshooting

### "Network Error" or CORS Issue
- Ensure backend is running on `http://localhost:4000`
- Check `VITE_API_URL` matches backend port
- Backend has CORS enabled (`cors` middleware in server.js)

### "Unauthorized" on Dashboard
- Check token exists: DevTools → Application → LocalStorage → token
- Token may be expired (default: 7 days)
- Try logout and login again

### Students Not Showing
- Ensure logged in (check token in localStorage)
- Backend running and reachable
- Check browser console for fetch errors

### Admin Not Seeding
- Check `.env` has `ADMIN_EMAIL` and `ADMIN_PASSWORD`
- Restart backend (`npm run dev`)
- Check terminal for "Admin user seeded" message
- If already exists, won't seed again (clear `backend/data/db.json` users array)

## Database (JSON Storage)

Current setup uses `backend/data/db.json` for simplicity.

Structure:
```json
{
  "users": [{ id, name, email, password (hashed) }],
  "students": [{ id, name, email }],
  "teachers": [],
  "subjects": [],
  "classes": [],
  "absences": [],
  "notes": [],
  "payments": []
}
```

**Note:** This is fine for prototyping/dev. For production, migrate to MySQL/PostgreSQL.

## Next Steps

- Add more page integrations (Teachers, Subjects, Classes, etc.)
- Migrate datastore to real database (MySQL/Postgres)
- Add user roles (admin, teacher, student)
- Implement more validation and error handling
- Add file uploads for student photos/documents
- Set up tests and CI/CD pipeline

## Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Never commit `.env` files to git (use `.env.example`)
- Implement rate limiting for auth endpoints
- Add CSRF protection for form submissions
- Sanitize all user input

---

For issues or questions, check the backend console and browser DevTools Network tab.
