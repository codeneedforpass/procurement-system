-- ============================================
-- CREATE ADMIN USER: admin@wmsu.edu.ph
-- ============================================
-- 
-- INSTRUCTIONS:
-- 1. First, create the user in Supabase Auth Dashboard:
--    - Go to Authentication → Users → Add User
--    - Email: admin@wmsu.edu.ph
--    - Password: admin123
--    - ✅ Check "Auto Confirm User"
--    - Click "Create User"
--
-- 2. Get the UUID:
--    - After creating, click on the user
--    - Copy the UUID (looks like: a1b2c3d4-e5f6-7890-abcd-ef1234567890)
--
-- 3. Replace 'YOUR_UUID_HERE' below with the actual UUID
--
-- 4. Make sure you've already run:
--    - schema.sql (creates tables)
--    - seed.sql (creates roles and departments)
--
-- 5. Run this SQL in Supabase SQL Editor
-- ============================================

-- Link admin user to users table with ADMIN role
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  'YOUR_UUID_HERE'::uuid,  -- ⚠️ REPLACE THIS with UUID from Supabase Auth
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

-- Verify the admin user was created correctly
SELECT 
  u.id,
  u.email,
  u.first_name || ' ' || u.last_name as full_name,
  r.name as role,
  d.name as department,
  d.code as department_code,
  u.is_active,
  u.created_at
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

-- Expected result:
-- email: admin@wmsu.edu.ph
-- role: ADMIN
-- department: Bachelor of Science in Information Technology
-- is_active: true

