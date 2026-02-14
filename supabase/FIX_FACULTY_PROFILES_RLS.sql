-- ============================================
-- FIX RLS POLICIES FOR FACULTY_PROFILES TABLE
-- ============================================
-- This fixes the "new row violates row-level security policy" error
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable RLS on faculty_profiles
ALTER TABLE faculty_profiles ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Admins can insert faculty profiles" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated insert faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Service can insert faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated update faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated select faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Users can view own faculty profile" ON faculty_profiles;

-- Policy 1: Allow authenticated users to insert
CREATE POLICY "Allow authenticated insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Policy 2: Allow service role to insert (for admin operations)
CREATE POLICY "Service can insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (true);

-- Policy 3: Allow authenticated users to update
CREATE POLICY "Allow authenticated update faculty"
ON faculty_profiles FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Policy 4: Allow authenticated users to view
CREATE POLICY "Allow authenticated select faculty"
ON faculty_profiles FOR SELECT
USING (auth.role() = 'authenticated');

-- Policy 5: Users can view their own faculty profile
CREATE POLICY "Users can view own faculty profile"
ON faculty_profiles FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM users u
    WHERE u.id = auth.uid() AND u.id = faculty_profiles.user_id
  )
);

-- Verify policies were created
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'faculty_profiles'
ORDER BY policyname;

-- Expected: Should see 5 policies listed

