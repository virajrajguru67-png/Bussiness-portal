# Fix: CredentialsSignin Error

## 🔴 Problem
Error: "CredentialsSignin" - This means NextAuth's `authorize` function returned `null`, which happens when:
1. Backend API is not running/accessible
2. API returns an error
3. Response format doesn't match expected structure

## ✅ Solution

### Step 1: Ensure Backend is Running

**Check if backend is running:**
```bash
netstat -ano | findstr :4000
```

**If not running, start it:**
```bash
cd backend
npm run start:dev
```

**Wait for:**
```
Application is running on: http://localhost:4000
```

### Step 2: Test API Directly

Open browser and go to: http://localhost:4000/api

Or test login endpoint:
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"superadmin@example.com\",\"password\":\"admin123\"}"
```

### Step 3: Check Browser Console

1. Open DevTools (F12)
2. Go to Console tab
3. Try to login
4. Look for these logs (I added them):
   - "Calling API: ..."
   - "Response status: ..."
   - "Login API Response: ..."
   - "Extracted response data: ..."

### Step 4: Check Network Tab

1. Open DevTools (F12)
2. Go to Network tab
3. Try to login
4. Find `/api/auth/login` request
5. Check:
   - **Status**: Should be 200 (not 404, 500, or failed)
   - **Response**: Should show JSON with user data
   - **CORS**: Should not show CORS errors

## Common Causes

### 1. Backend Not Running
**Fix**: Start backend with `npm run start:dev`

### 2. CORS Error
**Fix**: Check `CORS_ORIGIN=http://localhost:3000` in backend `.env`

### 3. Network Error
**Fix**: Check `NEXT_PUBLIC_API_URL=http://localhost:4000` in frontend `.env.local`

### 4. Wrong Response Format
**Expected**: `{ data: { user: {...}, access_token: "..." } }`

## Debug Steps

1. ✅ Check backend terminal - is it running?
2. ✅ Check browser console - what errors do you see?
3. ✅ Check network tab - what's the API response?
4. ✅ Test API directly - does curl work?

## What I Fixed

1. ✅ Added detailed logging in `authorize` function
2. ✅ Added error handling for different response formats
3. ✅ Added console logs to track the flow

## Next Steps

1. **Start backend** (if not running)
2. **Open browser console** (F12)
3. **Try login again**
4. **Check console logs** - they will show exactly what's happening
5. **Share the console output** if still not working

The detailed logs will show:
- API URL being called
- Response status
- Full API response
- How it's being parsed
- Where it's failing

