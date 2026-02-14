# Create Admin Account: admin@wmsu.edu.ph

## Complete Step-by-Step Instructions

### ⚠️ IMPORTANT: You Must Do BOTH Steps

---

## STEP 1: Create User in Supabase Auth Dashboard (REQUIRED)

**Why?** SQL cannot create users with passwords directly. Supabase Auth handles password hashing securely.

### Instructions:

1. **Go to your Supabase Dashboard**
   - URL: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
   - Or go to https://supabase.com/dashboard → Select your project

2. **Navigate to Authentication**
   - Click **"Authentication"** in the left sidebar
   - Click **"Users"** tab

3. **Create New User**
   - Click **"Add User"** button (top right, blue button)
   - Fill in the form:
     - **Email**: `admin@wmsu.edu.ph`
     - **Password**: `admin123`
     - **✅ Auto Confirm User**: **CHECK THIS BOX** (very important!)
     - **Send Invite Email**: Leave unchecked (optional)
   - Click **"Create User"**

4. **Verify User Created**
   - You should see `admin@wmsu.edu.ph` in the users list
   - Status should show as "Confirmed" (green)

---

## STEP 2: Link User to Database (Run SQL)

After Step 1 is complete, run this SQL in Supabase SQL Editor:

1. **Go to SQL Editor**
   - In Supabase Dashboard, click **"SQL Editor"** in left sidebar
   - Click **"New Query"**

2. **Copy and Paste This SQL:**

```sql
-- Link admin user to users table with ADMIN role
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  au.id,  -- Automatically gets UUID from auth.users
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

-- Verify
SELECT 
  u.email,
  u.first_name || ' ' || u.last_name as full_name,
  r.name as role,
  d.name as department,
  u.is_active
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';
```

3. **Click "Run"** (or press Ctrl+Enter)

4. **Check Results**
   - You should see the admin user details in the results
   - Role should be "ADMIN"
   - Department should be "BSIT"
   - is_active should be "true"

---

## STEP 3: Test Login

1. **Go to your frontend**: http://localhost:5173
2. **Click "Login as Admin"**
3. **Enter credentials**:
   - Email: `admin@wmsu.edu.ph`
   - Password: `admin123`
4. **Click "Sign in"**

You should be logged in and redirected to the dashboard!

---

## Troubleshooting

### Error: "User not found" when running SQL
- **Solution**: Make sure you completed Step 1 first (create user in Auth Dashboard)
- Check that the email is exactly `admin@wmsu.edu.ph` in auth.users

### Error: "Role 'ADMIN' not found"
- **Solution**: Run `supabase/seed.sql` first to create roles and departments

### Error: "Invalid login credentials"
- **Solution**: 
  - Verify email is exactly `admin@wmsu.edu.ph`
  - Verify password is exactly `admin123`
  - Make sure "Auto Confirm User" was checked when creating the user

### User exists but can't access admin features
- **Solution**: 
  - Check that the user is linked to the `users` table (run the verification query)
  - Verify `role_id` points to ADMIN role
  - Verify `is_active = TRUE`

---

## Why Two Steps?

1. **Step 1 (Dashboard)**: Creates the user in Supabase Auth system
   - Handles password hashing securely
   - Sets up authentication
   - Cannot be done via SQL safely

2. **Step 2 (SQL)**: Links the auth user to your application database
   - Adds role and department information
   - Makes the user available in your app
   - Can be done via SQL

Both are required for the user to work properly!

---

## Quick Checklist

- [ ] Created user in Supabase Auth Dashboard
- [ ] Checked "Auto Confirm User" box
- [ ] User appears in Authentication → Users list
- [ ] Ran the SQL script in SQL Editor
- [ ] Verification query shows correct role and department
- [ ] Can log in with admin@wmsu.edu.ph / admin123

Once all checked, you're done! ✅

