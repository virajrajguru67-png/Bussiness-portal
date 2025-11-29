# How to Start Backend Server

## The Problem
Backend server is NOT running, which is why login shows "invalid email and password".

## Solution: Start Backend Server

### Method 1: Using npm (Recommended)
```bash
cd backend
npm run start:dev
```

Wait for this message:
```
Application is running on: http://localhost:4000
```

### Method 2: Using nest CLI
```bash
cd backend
npx nest start --watch
```

## Verify Backend is Running

### Check 1: Port Check
```bash
netstat -ano | findstr :4000
```
Should show a process using port 4000.

### Check 2: Test API
```bash
curl http://localhost:4000/api
```
Should return API information.

### Check 3: Test Login Endpoint
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"superadmin@example.com\",\"password\":\"admin123\"}"
```

Should return:
```json
{
  "data": {
    "access_token": "...",
    "user": {
      "id": "...",
      "email": "superadmin@example.com",
      ...
    }
  }
}
```

## Common Issues

### Issue 1: Port Already in Use
**Error**: `EADDRINUSE: address already in use :::4000`

**Solution**:
```bash
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Issue 2: Database Connection Error
**Error**: `Can't reach database server`

**Solution**:
1. Check PostgreSQL is running
2. Verify DATABASE_URL in `.env` file
3. Test connection: `npx prisma db execute --stdin <<< "SELECT 1;"`

### Issue 3: Module Not Found
**Error**: `Cannot find module`

**Solution**:
```bash
cd backend
npm install
```

## After Backend Starts

1. ✅ Backend running on http://localhost:4000
2. ✅ Frontend running on http://localhost:3000
3. ✅ Try login again at http://localhost:3000/login

## Login Credentials

- **Super Admin**: `superadmin@example.com` / `admin123`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`


