# Fix: Invalid Email and Password Error

## Problem
Getting "Invalid email or password" when trying to login with `superadmin@example.com` / `admin123`

## Solutions

### Step 1: Verify Backend is Running

Check if backend server is running on port 4000:
```bash
# Check if port 4000 is in use
netstat -ano | findstr :4000

# Or test the API directly
curl http://localhost:4000/api
```

If backend is not running:
```bash
cd backend
npm run start:dev
```

### Step 2: Verify Database Users Exist

```bash
cd backend
npx prisma studio
```

This opens a browser window. Check the `User` table to see if `superadmin@example.com` exists.

Or run:
```bash
npx prisma db execute --stdin <<< "SELECT email, role FROM users;"
```

### Step 3: Test Login API Directly

```bash
cd backend
node test-login.js
```

Or use curl:
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"superadmin@example.com\",\"password\":\"admin123\"}"
```

### Step 4: Check Environment Variables

**Backend** (`backend/.env`):
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/business_platform?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
```

**Frontend** (`frontend/.env.local`):
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=0lciUsamLWnA4otd7qQ/+bokdewmTziTrOPYqiqL27I=
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Step 5: Re-seed Database (If Users Missing)

```bash
cd backend
npm run prisma:seed
```

### Step 6: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to login
4. Check for any error messages

### Step 7: Verify Password Hash

The password should be hashed with bcrypt. If you manually created the user, make sure password is hashed:

```javascript
const bcrypt = require('bcryptjs');
const hash = await bcrypt.hash('admin123', 10);
console.log(hash);
```

## Common Issues

### Issue 1: Backend Not Running
**Solution**: Start backend server with `npm run start:dev`

### Issue 2: Database Not Connected
**Solution**: Check PostgreSQL is running and DATABASE_URL is correct

### Issue 3: Users Not Seeded
**Solution**: Run `npm run prisma:seed` in backend directory

### Issue 4: CORS Error
**Solution**: Check CORS_ORIGIN in backend `.env` matches frontend URL

### Issue 5: Wrong API URL
**Solution**: Verify `NEXT_PUBLIC_API_URL` in frontend `.env.local`

## Quick Fix Commands

```bash
# 1. Ensure backend is running
cd backend
npm run start:dev

# 2. In another terminal, re-seed if needed
cd backend
npm run prisma:seed

# 3. Restart frontend
cd frontend
npm run dev
```

## Debug Steps

1. **Check backend logs** - Look for errors when login is attempted
2. **Check network tab** - See the actual API request/response
3. **Test API directly** - Use curl or Postman to test login endpoint
4. **Verify database** - Check users table exists and has data

## Still Not Working?

1. Clear browser cache and cookies
2. Restart both servers
3. Check all environment variables
4. Verify database connection
5. Check backend terminal for detailed error messages


