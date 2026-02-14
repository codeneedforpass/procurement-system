-- Create Admin User for WMSU Procurement System
-- Run this AFTER creating the user in Supabase Auth

-- Step 1: First, create the user in Supabase Auth Dashboard:
-- Go to Authentication → Users → Add User
-- Email: admin@wmsu.edu.ph
-- Password: admin123
-- Auto Confirm User: YES (check this box)

-- Step 2: After creating the user in Auth, get the user ID from Authentication → Users
-- Copy the UUID of the admin@wmsu.edu.ph user

-- Step 3: Replace 'USER_UUID_HERE' below with the actual UUID from Step 2, then run this SQL:

-- Link the auth user to the users table with ADMIN role
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
VALUES (
  'USER_UUID_HERE',  -- Replace with actual UUID from Supabase Auth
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
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = EXCLUDED.is_active;

-- Verify the user was created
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

