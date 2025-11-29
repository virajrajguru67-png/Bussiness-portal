# How to Start Servers

## ✅ Problem Found: Backend Server Not Running

The login fails because the **backend server is not running**. The frontend can't connect to the API.

## Solution: Start Both Servers

### Step 1: Start Backend Server

Open a terminal and run:
```bash
cd backend
npm run start:dev
```

Wait for this message:
```
Application is running on: http://localhost:4000
```

### Step 2: Start Frontend Server

Open **another terminal** and run:
```bash
cd frontend
npm run dev
```

Wait for this message:
```
✓ Ready in Xs
○ Local: http://localhost:3000
```

### Step 3: Try Login Again

1. Go to http://localhost:3000/login
2. Use these credentials:
   - **Email**: `superadmin@example.com`
   - **Password**: `admin123`

## Verified Working Credentials

✅ **Super Admin**: `superadmin@example.com` / `admin123`  
✅ **Admin**: `admin@example.com` / `admin123`  
✅ **User**: `user@example.com` / `user123`

All users exist in database and passwords are verified! ✅

## Quick Start Commands

**Terminal 1 (Backend):**
```bash
cd backend
npm run start:dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Troubleshooting

### If Backend Won't Start:
1. Check if port 4000 is already in use
2. Verify `.env` file exists in backend directory
3. Check database connection (PostgreSQL must be running)
4. Look for error messages in terminal

### If Frontend Won't Start:
1. Check if port 3000 is already in use
2. Verify `.env.local` file exists in frontend directory
3. Check for error messages in terminal

### If Login Still Fails:
1. Make sure BOTH servers are running
2. Check browser console (F12) for errors
3. Verify `NEXT_PUBLIC_API_URL=http://localhost:4000` in frontend `.env.local`
4. Check backend terminal for API request logs


