# Create Admin User - Step by Step Guide

## Overview
Create an admin user `admin@wmsu.edu.ph` with password `admin123` that can log in to the system.

## Step 1: Create User in Supabase Auth

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
2. Click **Authentication** in the left sidebar
3. Click **Users** tab
4. Click **Add User** button (top right)
5. Fill in the form:
   - **Email**: `admin@wmsu.edu.ph`
   - **Password**: `admin123`
   - **Auto Confirm User**: ✅ **Check this box** (important!)
   - **Send Invite Email**: ❌ Uncheck (optional)
6. Click **Create User**

## Step 2: Get the User UUID

1. After creating the user, you'll see the user in the list
2. Click on the user `admin@wmsu.edu.ph`
3. Copy the **UUID** (it looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)
4. Save this UUID - you'll need it for the next step

## Step 3: Link User to Database

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the SQL from `supabase/create_admin_user.sql`
4. **Replace `'USER_UUID_HERE'`** with the actual UUID you copied in Step 2
5. Click **Run** (or press Ctrl+Enter)

Example:
```sql
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',  -- Your actual UUID here
  'admin@wmsu.edu.ph',
  'System',
  'Administrator',
  (SELECT id FROM roles WHERE name = 'ADMIN'),
  (SELECT id FROM departments WHERE code = 'BSIT'),
  TRUE
);
```

## Step 4: Verify User Creation

Run this query to verify:
```sql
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

You should see:
- Email: `admin@wmsu.edu.ph`
- Role: `ADMIN`
- Department: `Bachelor of Science in Information Technology`
- Is Active: `true`

## Step 5: Test Login

1. Go to your frontend: `http://localhost:5173`
2. Click **"Login as Admin"**
3. Enter:
   - **Email**: `admin@wmsu.edu.ph`
   - **Password**: `admin123`
4. Click **Sign in**

You should be logged in as admin and redirected to the dashboard!

## Troubleshooting

### "User not found" error
- Make sure you created the user in Supabase Auth (Step 1)
- Check that the UUID matches exactly

### "Invalid login credentials"
- Verify the email is exactly `admin@wmsu.edu.ph`
- Verify the password is exactly `admin123`
- Make sure "Auto Confirm User" was checked when creating the user

### "Permission denied" error
- Make sure you ran the database schema (`supabase/schema.sql`)
- Make sure you ran the seed data (`supabase/seed.sql`)
- Make sure RLS policies are set up (`supabase/rls_policies.sql`)

### User exists but can't log in
- Check if the user is linked to the `users` table (run the verification query)
- Make sure `is_active` is `TRUE` in the users table

## Quick SQL Script (All-in-One)

If you already have the UUID, you can run this directly:

```sql
-- Replace YOUR_UUID_HERE with the actual UUID from Supabase Auth
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
VALUES (
  'YOUR_UUID_HERE',
  'admin@wmsu.edu.ph',
  'System',
  'Administrator',
  (SELECT id FROM roles WHERE name = 'ADMIN'),
  (SELECT id FROM departments WHERE code = 'BSIT'),
  TRUE
)
ON CONFLICT (id) DO UPDATE
SET 
  email = EXCLUDED.email,
  role_id = EXCLUDED.role_id,
  is_active = TRUE;
```

## Notes

- The user must be created in **Supabase Auth** first (for authentication)
- Then linked to the **users table** (for role and department info)
- The password is stored securely by Supabase Auth (hashed)
- Only users in the `users` table with `is_active = TRUE` can access the system

