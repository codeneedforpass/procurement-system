# Troubleshoot Login Issue

## Problem: "Invalid login credentials" error

You're getting this error when trying to log in with `admin@wmsu.edu.ph` / `admin123`.

## Quick Checklist

### ✅ Step 1: Verify User Exists in Supabase Auth

1. Go to Supabase Dashboard: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
2. Click **Authentication** → **Users**
3. Look for `admin@wmsu.edu.ph` in the list
4. **If NOT there**: You need to create it first (see Step 2)
5. **If it exists**: Check the status - should be "Confirmed" (green)

### ✅ Step 2: Create User (If Not Exists)

1. In Authentication → Users, click **"Add User"**
2. Fill in:
   - **Email**: `admin@wmsu.edu.ph`
   - **Password**: `admin123`
   - **✅ Auto Confirm User**: CHECK THIS
3. Click **"Create User"**

### ✅ Step 3: Verify User is Linked to Database

Run this SQL in Supabase SQL Editor:

```sql
-- Check if user exists in auth.users
SELECT id, email, email_confirmed_at, created_at 
FROM auth.users 
WHERE email = 'admin@wmsu.edu.ph';

-- Check if user is linked to users table
SELECT 
  u.id,
  u.email,
  u.first_name,
  u.last_name,
  r.name as role,
  d.name as department,
  u.is_active
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';
```

**Expected Results:**
- First query should return 1 row with the user
- Second query should return 1 row with role = "ADMIN"

**If second query returns nothing**, run the linking SQL:

```sql
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  au.id,
  'admin@wmsu.edu.ph',
  'System',
  'Administrator',
  r.id,
  d.id,
  TRUE
FROM auth.users au
CROSS JOIN roles r
CROSS JOIN departments d
WHERE au.email = 'admin@wmsu.edu.ph'
  AND r.name = 'ADMIN'
  AND d.code = 'BSIT'
ON CONFLICT (id) DO UPDATE
SET 
  email = EXCLUDED.email,
  role_id = EXCLUDED.role_id,
  is_active = TRUE;
```

### ✅ Step 4: Check Email Confirmation

The user must be confirmed. Check:

```sql
SELECT email, email_confirmed_at 
FROM auth.users 
WHERE email = 'admin@wmsu.edu.ph';
```

If `email_confirmed_at` is NULL, the user can't log in. You need to:
- Recreate the user with "Auto Confirm User" checked, OR
- Manually confirm via Supabase Dashboard

### ✅ Step 5: Test Password

Try resetting the password in Supabase Dashboard:
1. Go to Authentication → Users
2. Click on `admin@wmsu.edu.ph`
3. Click "Reset Password" or "Send Password Reset"
4. Or delete and recreate the user

### ✅ Step 6: Check Browser Console

Open browser console (F12) and check for:
- Network errors (400, 401, 500)
- CORS errors
- Supabase connection errors

### ✅ Step 7: Verify Environment Variables

Check that `.env` file exists in `frontend/` folder:

```env
VITE_SUPABASE_URL=https://rezwmahhcepkcqntrqvn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Restart dev server** after checking `.env`:
```bash
# Stop server (Ctrl+C)
cd frontend
npm run dev
```

## Common Issues & Solutions

### Issue 1: User Not Confirmed
**Error**: "Invalid login credentials"
**Solution**: Make sure "Auto Confirm User" was checked when creating user

### Issue 2: Wrong Email/Password
**Error**: "Invalid login credentials"
**Solution**: 
- Double-check email: `admin@wmsu.edu.ph` (not `admin@bsit.edu`)
- Double-check password: `admin123` (exact match, case-sensitive)

### Issue 3: User Not Linked to Database
**Error**: Login works but user has no role/permissions
**Solution**: Run the linking SQL (Step 3)

### Issue 4: Environment Variables Not Loaded
**Error**: Connection errors in console
**Solution**: 
- Check `.env` file exists
- Restart dev server
- Clear browser cache

### Issue 5: CORS or Network Errors
**Error**: 400/401/500 in console
**Solution**: 
- Check Supabase project is active
- Verify credentials in `.env`
- Check Supabase Dashboard → Settings → API for correct URLs

## Quick Fix: Recreate User

If nothing works, delete and recreate:

1. **Delete in Supabase Dashboard**:
   - Authentication → Users → Find `admin@wmsu.edu.ph` → Delete

2. **Recreate**:
   - Add User
   - Email: `admin@wmsu.edu.ph`
   - Password: `admin123`
   - ✅ Auto Confirm User
   - Create User

3. **Link to Database**:
   - Run the SQL from Step 3

4. **Test Login**:
   - Try logging in again

## Debug SQL Queries

Run these to check everything:

```sql
-- 1. Check auth user exists and is confirmed
SELECT 
  id,
  email,
  email_confirmed_at IS NOT NULL as is_confirmed,
  created_at
FROM auth.users
WHERE email = 'admin@wmsu.edu.ph';

-- 2. Check user is linked to users table
SELECT 
  u.email,
  u.is_active,
  r.name as role,
  d.name as department
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

-- 3. Check roles exist
SELECT name FROM roles WHERE name = 'ADMIN';

-- 4. Check departments exist
SELECT code, name FROM departments WHERE code = 'BSIT';
```

All queries should return results for the setup to be correct.

