# Fix Infinite Loop and 500 Error

## Current Issues

1. ❌ **Infinite Loop**: "Maximum update depth exceeded"
2. ❌ **500 Error**: Error fetching profile from Supabase
3. ❌ **Blank Page**: App won't load

## Quick Fix (2 Steps)

### Step 1: Temporarily Disable RLS (For Testing)

Run this SQL in Supabase SQL Editor to fix the 500 error:

```sql
-- Temporarily disable RLS on users table
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

This allows queries to work while we fix the RLS policies.

### Step 2: Restart Dev Server

```bash
# Stop server (Ctrl+C)
cd frontend
npm run dev
```

The infinite loop should be fixed in the code changes I made.

## What I Fixed

1. ✅ **App.jsx**: Added loading state to prevent redirect loops
2. ✅ **authStore.js**: Better initialization logic to prevent multiple calls
3. ✅ **ProtectedRoute.jsx**: Removed duplicate initialization

## After Fixing

1. The page should load (no more infinite loop)
2. The 500 error should be gone (RLS disabled)
3. You should be able to see the login page

## Next Steps (After It Works)

Once everything is working:

1. **Re-enable RLS**:
   ```sql
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ```

2. **Set up proper RLS policies**:
   - Run `supabase/FIX_RLS_POLICIES.sql`
   - This will allow users to query their own profile

3. **Test login**:
   - Create user in Supabase Auth Dashboard
   - Link user to database
   - Try logging in

## If Still Not Working

1. **Clear browser cache**: Ctrl+Shift+Delete
2. **Hard refresh**: Ctrl+F5
3. **Check console**: Look for specific error messages
4. **Verify .env file**: Make sure Supabase credentials are correct

