# E-Commerce Application - Setup & Troubleshooting Guide

## Problem Fixed ✅

The login and register pages were not working because the database tables were not properly initialized. This has been resolved!

## Database Setup

The database has been successfully initialized with all required tables:
- ✓ Users table
- ✓ Categories table
- ✓ Products table
- ✓ Orders table
- ✓ Order items table
- ✓ Cart table

## Test Accounts

You can now login with these test accounts:

### Admin Account
- **Email:** admin@test.com
- **Password:** admin123
- **Role:** Admin

### User Account
- **Email:** user@test.com
- **Password:** user123
- **Role:** User

## How to Run the Application

### Backend Server (Port 3003)
```bash
cd backend
node server.js
```
or
```bash
cd backend
npm start
```

### Frontend Application (Port 3001)
```bash
cd frontend
npm start
```

## Current Status

- ✅ Backend server is running on http://localhost:3003
- ✅ Frontend application is running on http://localhost:3001
- ✅ Database is connected and initialized
- ✅ Test users are created

## If You Need to Reset the Database

If you ever need to reset the database (clear all data and start fresh):

```bash
cd backend
node reset-db.js
```

This will:
1. Drop the existing database
2. Create a new database
3. Create all tables
4. Insert test users

## Testing the Login/Register

1. Open http://localhost:3001 in your browser
2. Try logging in with one of the test accounts above
3. Or click "Register" to create a new account

### Login Page Features:
- Email validation
- Password field
- Role selection (User/Admin)
- Error messages for invalid credentials
- Redirect to appropriate dashboard based on role

### Register Page Features:
- Name field
- Email validation
- Password field
- Role selection (User/Admin)
- Error messages for validation failures
- Automatic login after successful registration

## API Endpoints

The backend provides these authentication endpoints:

- **POST** `/register` - Register a new user
  - Body: `{ name, email, password, role }`
  - Returns: `{ token, userId, role }`

- **POST** `/login` - Login existing user
  - Body: `{ email, password, role }`
  - Returns: `{ token, userId, role }`

## Troubleshooting

### If login still doesn't work:

1. **Check if backend is running:**
   ```bash
   curl http://localhost:3003
   ```
   Should return: `{"message":"Backend is running"}`

2. **Check browser console for errors:**
   - Open Developer Tools (F12)
   - Look at the Console tab for any errors
   - Check the Network tab to see if API calls are being made

3. **Verify database connection:**
   - Check backend terminal for "✓ Database connected successfully"
   - If not connected, verify MySQL is running
   - Check `.env` file settings

4. **Clear browser cache and localStorage:**
   ```javascript
   // In browser console:
   localStorage.clear();
   ```

5. **Restart both servers:**
   - Stop both frontend and backend (Ctrl+C)
   - Start backend first, then frontend

## Environment Variables

Make sure your `backend/.env` file has:
```
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=ecom
PORT=3003
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

## Common Issues Resolved

1. ✅ Foreign key constraint errors - Fixed by properly ordering table creation
2. ✅ Missing database tables - Created initialization script
3. ✅ No test users - Added admin and user test accounts
4. ✅ Password hashing - Implemented bcryptjs hashing
5. ✅ JWT token generation - Working correctly

## Next Steps

After successful login:
- Admin users will be redirected to `/admin/dashboard`
- Regular users will be redirected to `/user/home`

Your authentication token is stored in localStorage and will be automatically included in subsequent API requests.
