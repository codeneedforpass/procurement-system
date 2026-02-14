# Fix 400 Bad Request Error on Login

## The Error
You're seeing a `400 (Bad Request)` error when trying to log in. This means Supabase Auth is rejecting the login request.

## Most Common Cause: User Not Created or Not Confirmed

A 400 error from Supabase Auth usually means:
1. ❌ User doesn't exist in Supabase Auth
2. ❌ User exists but email is not confirmed
3. ❌ Wrong email/password combination

## Step-by-Step Fix

### Step 1: Check if User Exists in Supabase Auth

1. Go to: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
2. Click **Authentication** → **Users**
3. Look for `admin@wmsu.edu.ph` in the list

**If user DOES NOT exist:**
- Continue to Step 2

**If user EXISTS:**
- Check the status column
- If it shows "Unconfirmed" or no checkmark, go to Step 3
- If it shows "Confirmed" (green checkmark), go to Step 4

### Step 2: Create the User (If Not Exists)

1. In Authentication → Users, click **"Add User"** (top right)
2. Fill in the form:
   - **Email**: `admin@wmsu.edu.ph`
   - **Password**: `admin123`
   - **✅ Auto Confirm User**: **CHECK THIS BOX** (very important!)
   - **Send Invite Email**: Leave unchecked
3. Click **"Create User"**
4. You should see the user in the list with a green checkmark (Confirmed)

### Step 3: Confirm the User (If Unconfirmed)

If the user exists but is unconfirmed:

**Option A: Delete and Recreate (Easiest)**
1. Click on the user `admin@wmsu.edu.ph`
2. Click **"Delete User"**
3. Recreate following Step 2 above

**Option B: Manually Confirm**
1. Click on the user
2. Look for "Email Confirmed" or similar option
3. Manually confirm the user

### Step 4: Link User to Database

After the user is created and confirmed in Auth, link it to your database:

1. Go to **SQL Editor** in Supabase Dashboard
2. Click **"New Query"**
3. Copy and paste this SQL:

```sql
-- Link admin user to users table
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
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = TRUE;
```

4. Click **"Run"**

### Step 5: Verify Everything

Run these diagnostic queries:

```sql
-- 1. Check user exists in Auth and is confirmed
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
```

**Expected Results:**
- Query 1: Should return 1 row with `is_confirmed = true`
- Query 2: Should return 1 row with `role = 'ADMIN'` and `is_active = true`

### Step 6: Test Login Again

1. Go to: http://localhost:5173/login?type=admin
2. Email should be pre-filled: `admin@wmsu.edu.ph`
3. Enter password: `admin123`
4. Click **"Sign in"**

It should work now! ✅

## Quick Checklist

- [ ] User exists in Supabase Auth (Authentication → Users)
- [ ] User status shows "Confirmed" (green checkmark)
- [ ] User is linked to `users` table (run SQL from Step 4)
- [ ] Verification queries return correct results
- [ ] Can log in successfully

## Still Getting 400 Error?

If you still get a 400 error after all steps:

1. **Check browser console** for the exact error message
2. **Check Network tab** to see the full request/response
3. **Verify environment variables** in `.env` file:
   ```env
   VITE_SUPABASE_URL=https://rezwmahhcepkcqntrqvn.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. **Restart dev server** after checking `.env`:
   ```bash
   # Stop server (Ctrl+C)
   cd frontend
   npm run dev
   ```

## Common Error Messages

- **"Invalid login credentials"** → User doesn't exist or password wrong
- **"Email not confirmed"** → User exists but not confirmed
- **"User not found"** → User doesn't exist in Auth
- **400 Bad Request** → Usually means user doesn't exist or not confirmed

## Need More Help?

Check the Supabase Dashboard → Authentication → Users to see:
- All users in the system
- Their confirmation status
- When they were created

This will help identify what's missing!

