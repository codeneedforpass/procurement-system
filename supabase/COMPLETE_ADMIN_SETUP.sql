-- ============================================
-- COMPLETE ADMIN USER SETUP
-- ============================================
-- 
-- IMPORTANT: You MUST create the user in Supabase Auth Dashboard FIRST
-- SQL cannot create auth users directly (password hashing is required)
--
-- STEP 1: Create User in Dashboard (REQUIRED)
-- ============================================
-- 1. Go to: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
-- 2. Click "Authentication" in left sidebar
-- 3. Click "Users" tab
-- 4. Click "Add User" button (top right)
-- 5. Fill in:
--    - Email: admin@wmsu.edu.ph
--    - Password: admin123
--    - ✅ CHECK "Auto Confirm User" (very important!)
--    - ❌ Uncheck "Send Invite Email" (optional)
-- 6. Click "Create User"
--
-- STEP 2: Run This SQL (After Step 1)
-- ============================================
-- This will automatically link the user to your users table

-- Link admin user to users table with ADMIN role
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  au.id,  -- Gets UUID from auth.users automatically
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

-- Verify the admin user was created correctly
SELECT 
  u.id,
  u.email,
  u.first_name || ' ' || u.last_name as full_name,
  r.name as role,
  d.name as department,
  u.is_active,
  u.created_at
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

-- Expected Result:
-- email: admin@wmsu.edu.ph
-- full_name: System Administrator
-- role: ADMIN
-- department: Bachelor of Science in Information Technology
-- is_active: true

