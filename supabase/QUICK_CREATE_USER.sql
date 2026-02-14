-- ============================================
-- QUICK CREATE USER - COPY AND PASTE
-- ============================================
-- Replace the values below with actual user data
-- ============================================

-- Step 1: Create user in users table
INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  gen_random_uuid(),
  'user@wmsu.edu.ph', -- ⚠️ REPLACE: User email
  'John', -- ⚠️ REPLACE: First name
  'Doe', -- ⚠️ REPLACE: Last name
  (SELECT id FROM roles WHERE name = 'FACULTY'), -- ⚠️ REPLACE: 'FACULTY', 'ADMIN', 'DEPARTMENT_HEAD', etc.
  (SELECT id FROM departments WHERE code = 'BSIT'), -- ⚠️ REPLACE: 'BSIT', 'BSCS', 'ACT'
  TRUE
ON CONFLICT (email) DO UPDATE
SET 
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = TRUE
RETURNING id, email;

-- Step 2: Create faculty profile (if employee ID provided)
INSERT INTO faculty_profiles (user_id, employee_id, position)
SELECT 
  u.id,
  '2024-001', -- ⚠️ REPLACE: Employee ID
  'Faculty' -- ⚠️ REPLACE: Position (e.g., 'Faculty', 'Assistant Professor', etc.)
FROM users u
WHERE u.email = 'user@wmsu.edu.ph' -- ⚠️ REPLACE: Same email as above
ON CONFLICT (user_id) DO UPDATE
SET 
  employee_id = EXCLUDED.employee_id,
  position = EXCLUDED.position;

-- ============================================
-- EXAMPLE: Create a BSIT Faculty member
-- ============================================

INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
SELECT 
  gen_random_uuid(),
  'faculty@wmsu.edu.ph',
  'Jane',
  'Smith',
  (SELECT id FROM roles WHERE name = 'FACULTY'),
  (SELECT id FROM departments WHERE code = 'BSIT'),
  TRUE
ON CONFLICT (email) DO UPDATE
SET 
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role_id = EXCLUDED.role_id,
  department_id = EXCLUDED.department_id,
  is_active = TRUE;

INSERT INTO faculty_profiles (user_id, employee_id, position)
SELECT 
  u.id,
  '2024-002',
  'Assistant Professor'
FROM users u
WHERE u.email = 'faculty@wmsu.edu.ph'
ON CONFLICT (user_id) DO UPDATE
SET 
  employee_id = EXCLUDED.employee_id,
  position = EXCLUDED.position;

