# Quick Fix: Login Issue

## The Problem
You're getting "Invalid login credentials" when trying to log in with `admin@wmsu.edu.ph`.

## Most Likely Causes

### 1. User Not Created in Supabase Auth ⚠️ MOST COMMON
The user must exist in Supabase Auth before you can log in.

**Fix:**
1. Go to: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
2. Click **Authentication** → **Users**
3. Check if `admin@wmsu.edu.ph` exists
4. **If NOT there**, click **"Add User"**:
   - Email: `admin@wmsu.edu.ph`
   - Password: `admin123`
   - ✅ **CHECK "Auto Confirm User"** (very important!)
   - Click "Create User"

### 2. User Not Confirmed
If user exists but `email_confirmed_at` is NULL, they can't log in.

**Fix:**
- Delete the user and recreate with "Auto Confirm User" checked
- OR manually confirm in Supabase Dashboard

### 3. User Not Linked to Database
User exists in Auth but not in your `users` table.

**Fix:** Run this SQL in Supabase SQL Editor:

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

## Quick Diagnostic Queries

Run these in Supabase SQL Editor to check everything:

```sql
-- 1. Check if user exists in Auth
SELECT id, email, email_confirmed_at IS NOT NULL as confirmed
FROM auth.users 
WHERE email = 'admin@wmsu.edu.ph';

-- 2. Check if user is linked
SELECT u.email, r.name as role, u.is_active
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
WHERE u.email = 'admin@wmsu.edu.ph';
```

**Expected:**
- Query 1: Should return 1 row with `confirmed = true`
- Query 2: Should return 1 row with `role = 'ADMIN'` and `is_active = true`

## Step-by-Step Fix

1. ✅ **Create user in Supabase Auth** (if not exists)
2. ✅ **Link user to database** (run SQL above)
3. ✅ **Verify with diagnostic queries**
4. ✅ **Try logging in again**

## Updated Login Page

I've updated the login page to:
- Pre-fill `admin@wmsu.edu.ph` (was `admin@bsit.edu`)
- Show correct credentials in the hint

**Restart your dev server** to see the changes:
```bash
# Stop server (Ctrl+C)
cd frontend
npm run dev
```

## Still Not Working?

Check browser console (F12) for:
- Network errors (400, 401, 500)
- Supabase connection errors
- CORS errors

Also verify `.env` file has correct credentials:
```env
VITE_SUPABASE_URL=https://rezwmahhcepkcqntrqvn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

