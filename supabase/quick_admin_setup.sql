-- Quick Admin User Setup
-- IMPORTANT: Create the user in Supabase Auth FIRST (Authentication → Users)
-- Then get the UUID and replace USER_UUID_HERE below

-- Step 1: Make sure roles and departments exist (from seed.sql)
-- If not, run seed.sql first

-- Step 2: Replace USER_UUID_HERE with the actual UUID from Supabase Auth
-- Get it from: Authentication → Users → Click on admin@wmsu.edu.ph → Copy UUID

-- Step 3: Run this SQL
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  'USER_UUID_HERE'::uuid,  -- ⚠️ REPLACE THIS with actual UUID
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

-- Verify
SELECT 
  u.email,
  u.first_name || ' ' || u.last_name as name,
  r.name as role,
  d.name as department,
  u.is_active
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

