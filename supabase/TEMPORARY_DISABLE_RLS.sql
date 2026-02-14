-- ============================================
-- TEMPORARILY DISABLE RLS FOR TESTING
-- ============================================
-- ⚠️ WARNING: This is for DEVELOPMENT ONLY!
-- Never use this in production!
-- ============================================

-- Disable RLS on users table temporarily
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- Verify RLS is disabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' AND tablename = 'users';

-- Expected: rowsecurity should be false

-- ============================================
-- TO RE-ENABLE RLS LATER:
-- ============================================
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- Then run supabase/FIX_RLS_POLICIES.sql to set up proper policies

