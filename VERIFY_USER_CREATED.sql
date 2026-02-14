-- ============================================
-- VERIFY USER CREATED SUCCESSFULLY
-- ============================================
-- Run this to check if the user was created correctly
-- ============================================

-- Check if user exists in auth.users
SELECT 
  id,
  email,
  email_confirmed_at IS NOT NULL as is_confirmed,
  created_at
FROM auth.users
WHERE email = '2021@wmsu.edu.ph';

-- Check if user is linked to users table
SELECT 
  u.id,
  u.email,
  u.first_name,
  u.last_name,
  r.name as role,
  d.name as department,
  d.code as department_code,
  u.is_active
FROM users u
JOIN roles r ON u.role_id = r.id
JOIN departments d ON u.department_id = d.id
WHERE u.email = '2021@wmsu.edu.ph';

-- Check faculty profile
SELECT 
  fp.employee_id,
  fp.position,
  u.first_name || ' ' || u.last_name as full_name,
  u.email
FROM faculty_profiles fp
JOIN users u ON fp.user_id = u.id
WHERE u.email = '2021@wmsu.edu.ph';

-- Complete verification
SELECT 
  'Auth User' as check_type,
  CASE 
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = '2021@wmsu.edu.ph' AND email_confirmed_at IS NOT NULL)
    THEN '✅ EXISTS AND CONFIRMED'
    ELSE '❌ NOT FOUND OR NOT CONFIRMED'
  END as status
UNION ALL
SELECT 
  'Linked to Users Table' as check_type,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM users u
      JOIN roles r ON u.role_id = r.id
      WHERE u.email = '2021@wmsu.edu.ph' 
      AND r.name = 'FACULTY' 
      AND u.is_active = TRUE
    )
    THEN '✅ PROPERLY LINKED'
    ELSE '❌ NOT LINKED'
  END as status
UNION ALL
SELECT 
  'Faculty Profile' as check_type,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM faculty_profiles fp
      JOIN users u ON fp.user_id = u.id
      WHERE u.email = '2021@wmsu.edu.ph'
      AND fp.employee_id = '2021'
    )
    THEN '✅ PROFILE CREATED'
    ELSE '❌ PROFILE NOT FOUND'
  END as status;

