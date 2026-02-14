-- ============================================
-- CREATE USER DIRECTLY IN DATABASE
-- ============================================
-- This SQL creates a user directly in the database tables
-- Run this in Supabase SQL Editor
-- ============================================

-- Example: Create a user with these details
-- Replace these values with actual user data:
-- - email: 'user@wmsu.edu.ph'
-- - first_name: 'John'
-- - last_name: 'Doe'
-- - employee_id: '2024-001'
-- - position: 'Faculty'
-- - role_name: 'FACULTY' (or 'ADMIN', 'DEPARTMENT_HEAD', etc.)
-- - department_code: 'BSIT' (or 'BSCS', 'ACT')

-- Step 1: Insert into users table
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  gen_random_uuid(), -- Generate a new UUID for the user
  'user@wmsu.edu.ph', -- Replace with actual email
  'John', -- Replace with first name
  'Doe', -- Replace with last name
  r.id, -- Role ID (automatically gets from roles table)
  d.id, -- Department ID (automatically gets from departments table)
  TRUE
FROM roles r
CROSS JOIN departments d
WHERE r.name = 'FACULTY' -- Replace with actual role name
  AND d.code = 'BSIT' -- Replace with actual department code
RETURNING id, email, first_name, last_name;

-- Step 2: Create faculty profile (if employee_id is provided)
INSERT INTO faculty_profiles (user_id, employee_id, position)
SELECT 
  u.id,
  '2024-001', -- Replace with actual employee ID
  'Faculty' -- Replace with actual position
FROM users u
WHERE u.email = 'user@wmsu.edu.ph' -- Replace with actual email
ON CONFLICT (user_id) DO UPDATE
SET 
  employee_id = EXCLUDED.employee_id,
  position = EXCLUDED.position;

-- ============================================
-- COMPLETE EXAMPLE WITH ALL FIELDS
-- ============================================

-- Example: Create a complete user
DO $$
DECLARE
  v_user_id UUID;
  v_role_id UUID;
  v_dept_id UUID;
  v_email TEXT := 'faculty@wmsu.edu.ph';
  v_first_name TEXT := 'Jane';
  v_last_name TEXT := 'Smith';
  v_employee_id TEXT := '2024-002';
  v_position TEXT := 'Assistant Professor';
  v_role_name TEXT := 'FACULTY';
  v_dept_code TEXT := 'BSIT';
BEGIN
  -- Get role ID
  SELECT id INTO v_role_id FROM roles WHERE name = v_role_name;
  IF v_role_id IS NULL THEN
    RAISE EXCEPTION 'Role % not found', v_role_name;
  END IF;

  -- Get department ID
  SELECT id INTO v_dept_id FROM departments WHERE code = v_dept_code;
  IF v_dept_id IS NULL THEN
    RAISE EXCEPTION 'Department % not found', v_dept_code;
  END IF;

  -- Generate UUID for user
  v_user_id := gen_random_uuid();

  -- Insert into users table
  INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
  VALUES (v_user_id, v_email, v_first_name, v_last_name, v_role_id, v_dept_id, TRUE)
  ON CONFLICT (id) DO UPDATE
  SET 
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    role_id = EXCLUDED.role_id,
    department_id = EXCLUDED.department_id,
    is_active = TRUE;

  -- Create faculty profile
  INSERT INTO faculty_profiles (user_id, employee_id, position)
  VALUES (v_user_id, v_employee_id, v_position)
  ON CONFLICT (user_id) DO UPDATE
  SET 
    employee_id = EXCLUDED.employee_id,
    position = EXCLUDED.position;

  RAISE NOTICE 'User created successfully! ID: %, Email: %', v_user_id, v_email;
END $$;

-- ============================================
-- QUICK INSERT (SIMPLE VERSION)
-- ============================================

-- Simple version - just replace the values
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  gen_random_uuid(),
  'newuser@wmsu.edu.ph', -- Email
  'First', -- First name
  'Last', -- Last name
  (SELECT id FROM roles WHERE name = 'FACULTY'), -- Role
  (SELECT id FROM departments WHERE code = 'BSIT'), -- Department
  TRUE
ON CONFLICT (email) DO UPDATE
SET 
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = TRUE
RETURNING id;

-- Then create faculty profile (use the ID from above)
INSERT INTO faculty_profiles (user_id, employee_id, position)
VALUES (
  (SELECT id FROM users WHERE email = 'newuser@wmsu.edu.ph'),
  '2024-003', -- Employee ID
  'Faculty' -- Position
)
ON CONFLICT (user_id) DO UPDATE
SET 
  employee_id = EXCLUDED.employee_id,
  position = EXCLUDED.position;

-- ============================================
-- VERIFY USER WAS CREATED
-- ============================================

SELECT 
  u.id,
  u.email,
  u.first_name,
  u.last_name,
  u.is_active,
  r.name as role_name,
  d.name as department_name,
  d.code as department_code,
  fp.employee_id,
  fp.position
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN departments d ON u.department_id = d.id
LEFT JOIN faculty_profiles fp ON u.id = fp.user_id
WHERE u.email = 'newuser@wmsu.edu.ph'; -- Replace with the email you used

