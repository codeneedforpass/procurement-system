# Fix 500 Internal Server Error

## The Problem

You're getting a 500 error when trying to query the `users` table. This usually means:

1. **RLS (Row Level Security) policies are blocking the query**
2. **User is not linked to the `users` table yet**
3. **RLS policies need to be updated**

## Quick Fix

### Step 1: Check RLS Policies

Run this in Supabase SQL Editor to check if RLS is enabled:

```sql
-- Check if RLS is enabled on users table
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' AND tablename = 'users';
```

If `rowsecurity = true`, RLS is enabled and you need policies.

### Step 2: Update RLS Policies

Run this SQL to add/update RLS policies for the users table:

```sql
-- Drop existing policies if any
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Admins can view all users" ON users;

-- Allow users to see their own profile
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Allow admins to see all users
CREATE POLICY "Admins can view all users"
ON users FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM users u
    JOIN roles r ON u.role_id = r.id
    WHERE u.id = auth.uid() AND r.name = 'ADMIN'
  )
);

-- Allow service role to insert/update (for linking users)
-- This is handled by the anon key with proper RLS
```

### Step 3: Verify User is Linked

Make sure the user is linked to the database:

```sql
-- Check if user exists in users table
SELECT 
  u.id,
  u.email,
  r.name as role,
  u.is_active
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
WHERE u.email = 'admin@wmsu.edu.ph';
```

If this returns nothing, run the linking SQL from `supabase/LINK_ADMIN_USER_NOW.sql`

### Step 4: Test Again

After updating RLS policies and linking the user, try logging in again.

## Alternative: Temporarily Disable RLS (For Testing Only)

⚠️ **WARNING**: Only for development/testing! Never do this in production!

```sql
-- Temporarily disable RLS on users table (DEVELOPMENT ONLY!)
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

After testing, re-enable it:

```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
```

## Fixed Code Issues

I've also fixed:
1. ✅ Infinite loop in React (initialize function)
2. ✅ Better error handling when user profile doesn't exist
3. ✅ Prevents multiple initialization calls

**Restart your dev server** to see the fixes:
```bash
# Stop server (Ctrl+C)
cd frontend
npm run dev
```

## Still Getting 500?

1. Check Supabase Dashboard → Logs for detailed error messages
2. Check browser console (F12) → Network tab for the exact error
3. Verify RLS policies are set up correctly
4. Make sure user is linked to database

