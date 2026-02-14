-- ============================================
-- STEP 1: Get UUID from Supabase Auth
-- ============================================
-- First, make sure you've created the user in Supabase Auth Dashboard:
-- Authentication → Users → Add User
-- Email: admin@wmsu.edu.ph
-- Password: admin123
-- ✅ Check "Auto Confirm User"

-- Run this query to get the UUID from auth.users table:
SELECT 
  id,
  email,
  created_at
FROM auth.users
WHERE email = 'admin@wmsu.edu.ph';

-- Copy the UUID from the result above
-- ============================================

-- ============================================
-- STEP 2: Create Admin User (Replace UUID below)
-- ============================================
-- Replace 'PASTE_UUID_HERE' with the UUID from Step 1

INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  'PASTE_UUID_HERE'::uuid,  -- ⚠️ REPLACE 'PASTE_UUID_HERE' with actual UUID
  'admin@wmsu.edu.ph',
  'System',
  'Administrator',
  r.id,
  d.id,
  TRUE
FROM roles r, departments d
WHERE r.name = 'ADMIN' AND d.code = 'BSIT'
ON CONFLICT (id) DO UPDATE
SET 
  email = EXCLUDED.email,
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = TRUE;

-- ============================================
-- STEP 3: Verify Admin User
-- ============================================
SELECT 
  u.id,
  u.email,
  u.first_name || ' ' || u.last_name as full_name,
  r.name as role,
  d.name as department,
  u.is_active
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

