# Step-by-Step: Create Admin User (With Screenshots Guide)

## ⚠️ IMPORTANT: You MUST Create User in Supabase Dashboard First!

The 400 error means the user doesn't exist in Supabase Auth. Follow these exact steps:

---

## STEP 1: Open Supabase Dashboard

1. **Go to this URL**: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
   - Or go to: https://supabase.com/dashboard
   - Then click on your project

2. **You should see** your project dashboard with a sidebar on the left

---

## STEP 2: Navigate to Authentication

1. **Look at the LEFT SIDEBAR**
2. **Find and click** "Authentication" (it has a key/lock icon)
3. **You should see** a page with tabs: "Users", "Policies", "Providers", etc.

---

## STEP 3: Go to Users Tab

1. **Click the "Users" tab** (should be the first tab, already selected)
2. **You should see** a list of users (might be empty)
3. **Look for a button** at the top right that says **"Add User"** or **"Add user"** or **"New User"**

---

## STEP 4: Click Add User Button

1. **Click the "Add User" button** (usually blue, top right)
2. **A modal/popup should appear** with a form

---

## STEP 5: Fill in the Form

In the form that appears, fill in:

1. **Email field**: Type exactly: `admin@wmsu.edu.ph`
   - Make sure there are no spaces
   - Make sure it's exactly this email

2. **Password field**: Type exactly: `admin123`
   - Make sure it's exactly this password
   - Case-sensitive!

3. **Auto Confirm User**: 
   - **✅ CHECK THIS BOX** (very important!)
   - This allows the user to log in immediately without email confirmation

4. **Send Invite Email**: 
   - ❌ Leave this UNCHECKED (optional)

---

## STEP 6: Create the User

1. **Click the "Create User" button** (usually at the bottom of the form)
2. **Wait a moment** - the user should be created
3. **You should see** `admin@wmsu.edu.ph` appear in the users list
4. **Check the status** - it should show a green checkmark or "Confirmed"

---

## STEP 7: Verify User Was Created

1. **Look at the users list**
2. **Find** `admin@wmsu.edu.ph` in the list
3. **Check**:
   - ✅ Email is correct: `admin@wmsu.edu.ph`
   - ✅ Status shows "Confirmed" or has a green checkmark
   - ✅ User appears in the list

**If you see the user with "Confirmed" status, you're done with Step 1!**

---

## STEP 8: Link User to Database

Now that the user exists in Auth, link it to your database:

1. **In Supabase Dashboard**, click **"SQL Editor"** in the left sidebar
2. **Click "New Query"** button
3. **Copy and paste this SQL**:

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

4. **Click "Run"** button (or press Ctrl+Enter)
5. **You should see** a success message

---

## STEP 9: Verify Everything

Run this verification query in SQL Editor:

```sql
SELECT 
  'Auth User' as check_type,
  CASE 
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@wmsu.edu.ph' AND email_confirmed_at IS NOT NULL)
    THEN '✅ EXISTS AND CONFIRMED'
    ELSE '❌ DOES NOT EXIST'
  END as status
UNION ALL
SELECT 
  'Linked to Users Table' as check_type,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM users u
      JOIN roles r ON u.role_id = r.id
      WHERE u.email = 'admin@wmsu.edu.ph' 
      AND r.name = 'ADMIN' 
      AND u.is_active = TRUE
    )
    THEN '✅ PROPERLY LINKED'
    ELSE '❌ NOT LINKED'
  END as status;
```

**Both should show ✅ green checkmarks!**

---

## STEP 10: Test Login

1. **Go to**: http://localhost:5173/login?type=admin
2. **Email**: `admin@wmsu.edu.ph` (should be pre-filled)
3. **Password**: `admin123`
4. **Click "Sign in"**

**It should work now!** ✅

---

## Troubleshooting

### "I can't find the Add User button"
- Make sure you're in **Authentication → Users** tab
- Look at the top right of the page
- It might say "Add user" or "New User" or have a "+" icon

### "The user was created but shows Unconfirmed"
- Delete the user and recreate it
- Make sure **"Auto Confirm User"** is checked when creating

### "I get an error when running the SQL"
- Make sure you created the user in Auth first (Step 1-6)
- Make sure you've run `schema.sql` and `seed.sql` first
- Check the error message for details

### "Still getting 400 error after all steps"
- Check browser console (F12) for exact error
- Verify `.env` file has correct Supabase URL and key
- Restart dev server: `npm run dev`

---

## Quick Checklist

- [ ] Opened Supabase Dashboard
- [ ] Clicked Authentication → Users
- [ ] Clicked "Add User" button
- [ ] Filled in email: `admin@wmsu.edu.ph`
- [ ] Filled in password: `admin123`
- [ ] ✅ Checked "Auto Confirm User" box
- [ ] Clicked "Create User"
- [ ] User appears in list with "Confirmed" status
- [ ] Ran linking SQL in SQL Editor
- [ ] Verification query shows both ✅
- [ ] Can log in successfully

Once all checked, you're done! 🎉

