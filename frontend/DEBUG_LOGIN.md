# Debug Login Issue

## Steps to Debug

1. **Open Browser Console** (F12)
2. **Go to Console tab**
3. **Try to login**
4. **Check the console logs** - you should see:
   - "Attempting login with: { email: 'superadmin@example.com' }"
   - "Login API Response: {...}"
   - "Extracted response data: {...}"
   - "SignIn result: {...}"

## What to Look For

### If you see "Login API Response":
- Check if `data.data` exists
- Check if `data.data.user` exists
- Check if `data.data.access_token` exists

### If you see "Login error":
- Note the error message
- Check network tab for the actual API response

### If you see "Unexpected result":
- Check what the result object contains
- Verify NextAuth is working correctly

## Common Issues

1. **Backend not running** - Check http://localhost:4000/api
2. **Wrong API URL** - Check `NEXT_PUBLIC_API_URL` in `.env.local`
3. **CORS error** - Check backend CORS_ORIGIN setting
4. **Response format mismatch** - Check console logs for actual response

## Test API Directly

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@example.com","password":"admin123"}'
```

Should return JSON with `data.user` and `data.access_token`.

