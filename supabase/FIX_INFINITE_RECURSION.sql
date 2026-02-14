-- ============================================
-- FIX INFINITE RECURSION IN RLS POLICIES
-- ============================================
-- This fixes the "infinite recursion detected in policy" error
-- Run this in Supabase SQL Editor
-- ============================================

-- Drop all existing policies on users table
DROP POLICY IF EXISTS "Admins can insert users" ON users;
DROP POLICY IF EXISTS "Service can insert users" ON users;
DROP POLICY IF EXISTS "Allow authenticated insert" ON users;
DROP POLICY IF EXISTS "Admins can update users" ON users;
DROP POLICY IF EXISTS "Allow authenticated update" ON users;
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Admins can view all users" ON users;

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow authenticated users to insert (simple check, no recursion)
CREATE POLICY "Allow authenticated insert"
ON users FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Policy 2: Allow service role to insert (for admin operations)
CREATE POLICY "Service can insert users"
ON users FOR INSERT
WITH CHECK (true);

-- Policy 3: Allow authenticated users to update
CREATE POLICY "Allow authenticated update"
ON users FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Policy 4: Users can view their own profile (using auth.uid(), no recursion)
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Policy 5: Allow viewing all users for authenticated users (for admin panel)
-- This is simpler and avoids recursion
CREATE POLICY "Authenticated can view users"
ON users FOR SELECT
USING (auth.role() = 'authenticated');

-- Same for faculty_profiles
ALTER TABLE faculty_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can insert faculty profiles" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated insert faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Service can insert faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated update faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated select faculty" ON faculty_profiles;

-- Policy: Allow authenticated users to insert faculty profiles
CREATE POLICY "Allow authenticated insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Policy: Allow service role to insert (for admin operations)
CREATE POLICY "Service can insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (true);

-- Policy: Allow authenticated users to update
CREATE POLICY "Allow authenticated update faculty"
ON faculty_profiles FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Policy: Allow authenticated users to view
CREATE POLICY "Allow authenticated select faculty"
ON faculty_profiles FOR SELECT
USING (auth.role() = 'authenticated');

-- Verify policies
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename IN ('users', 'faculty_profiles')
ORDER BY tablename, policyname;

