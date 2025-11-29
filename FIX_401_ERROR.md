# Fixed: 401 Unauthorized Error

## 🔴 Problem
The API requests were returning `401 Unauthorized` because the authentication token wasn't being included in the request headers.

## ✅ Solution

### Issue
The `tools-builder` page was using the old `api` object from `lib/api.ts` which wasn't including the Bearer token in the Authorization header.

### Fix Applied

1. **Updated `tools-builder/page.tsx`** to use the `useApi` hook instead of the old `api` object
   - The `useApi` hook properly gets the access token from the NextAuth session
   - It automatically includes the token in the `Authorization: Bearer <token>` header

2. **Updated `lib/api.ts`** to also get tokens from session (for backward compatibility)
   - Added `getAccessToken()` helper function
   - Updated all API methods to include the token

### Code Changes

**Before:**
```typescript
import { api } from "@/lib/api"

const data = await api.get<any[]>("/tools-builder/forms")
```

**After:**
```typescript
import { useApi } from "@/hooks/use-api"

const api = useApi()
const data = await api.get<any[]>("/tools-builder/forms")
```

## ✅ Result

- ✅ API requests now include the authentication token
- ✅ 401 errors should be resolved
- ✅ All authenticated endpoints will work correctly

## 📋 For Other Pages

If you see 401 errors on other pages, update them to use the `useApi` hook:

```typescript
import { useApi } from "@/hooks/use-api"

export default function MyPage() {
  const api = useApi()
  
  // Use api.get(), api.post(), etc.
}
```

The `useApi` hook automatically:
- Gets the access token from the session
- Includes it in the Authorization header
- Handles errors properly

