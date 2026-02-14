-- ============================================
-- VERIFY ADMIN USER SETUP
-- ============================================
-- Run these queries to check if admin user is set up correctly
-- ============================================

-- 1. Check if user exists in Supabase Auth
SELECT 
  id,
  email,
  email_confirmed_at IS NOT NULL as is_confirmed,
  created_at,
  CASE 
    WHEN email_confirmed_at IS NULL THEN '❌ NOT CONFIRMED - Cannot log in!'
    ELSE '✅ CONFIRMED - Can log in'
  END as status
FROM auth.users
WHERE email = 'admin@wmsu.edu.ph';

-- Expected: Should return 1 row with is_confirmed = true

-- ============================================

-- 2. Check if user is linked to users table
SELECT 
  u.id,
  u.email,
  u.first_name || ' ' || u.last_name as full_name,
  r.name as role,
  d.name as department,
  u.is_active,
  CASE 
    WHEN u.id IS NULL THEN '❌ NOT LINKED - Run linking SQL!'
    WHEN u.is_active = FALSE THEN '❌ INACTIVE - Set is_active = TRUE'
    WHEN r.name != 'ADMIN' THEN '❌ WRONG ROLE - Should be ADMIN'
    ELSE '✅ PROPERLY LINKED'
  END as status
FROM users u
LEFT JOIN roles r ON u.role_id = r.id
LEFT JOIN departments d ON u.department_id = d.id
WHERE u.email = 'admin@wmsu.edu.ph';

-- Expected: Should return 1 row with role = 'ADMIN' and is_active = true

-- ============================================

-- 3. Check if roles exist
SELECT name, description 
FROM roles 
WHERE name = 'ADMIN';

-- Expected: Should return 1 row

-- ============================================

-- 4. Check if departments exist
SELECT code, name, is_active 
FROM departments 
WHERE code = 'BSIT';

-- Expected: Should return 1 row with is_active = true

-- ============================================

-- 5. COMPLETE CHECK - All in one
SELECT 
  'Auth User' as check_type,
  CASE 
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@wmsu.edu.ph' AND email_confirmed_at IS NOT NULL)
    THEN '✅ EXISTS AND CONFIRMED'
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@wmsu.edu.ph')
    THEN '⚠️ EXISTS BUT NOT CONFIRMED'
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
    WHEN EXISTS (SELECT 1 FROM users WHERE email = 'admin@wmsu.edu.ph')
    THEN '⚠️ LINKED BUT WRONG ROLE OR INACTIVE'
    ELSE '❌ NOT LINKED'
  END as status
UNION ALL
SELECT 
  'ADMIN Role Exists' as check_type,
  CASE 
    WHEN EXISTS (SELECT 1 FROM roles WHERE name = 'ADMIN')
    THEN '✅ EXISTS'
    ELSE '❌ DOES NOT EXIST - Run seed.sql!'
  END as status
UNION ALL
SELECT 
  'BSIT Department Exists' as check_type,
  CASE 
    WHEN EXISTS (SELECT 1 FROM departments WHERE code = 'BSIT' AND is_active = TRUE)
    THEN '✅ EXISTS'
    ELSE '❌ DOES NOT EXIST - Run seed.sql!'
  END as status;

-- This will show you exactly what's missing!

