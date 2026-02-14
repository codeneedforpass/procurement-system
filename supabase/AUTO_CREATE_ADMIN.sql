-- ============================================
-- AUTO CREATE ADMIN USER (No UUID needed!)
-- ============================================
-- This script automatically finds the UUID from auth.users
-- Make sure you've created the user in Supabase Auth first:
-- Authentication → Users → Add User
-- Email: admin@wmsu.edu.ph
-- Password: admin123
-- ✅ Check "Auto Confirm User"
-- ============================================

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

