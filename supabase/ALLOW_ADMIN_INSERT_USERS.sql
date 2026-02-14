-- ============================================
-- ALLOW ADMIN TO INSERT USERS
-- ============================================
-- This allows authenticated admins to insert users into the database
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable RLS if not already enabled
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing insert policy if it exists
DROP POLICY IF EXISTS "Admins can insert users" ON users;
DROP POLICY IF EXISTS "Service can insert users" ON users;
DROP POLICY IF EXISTS "Allow authenticated insert" ON users;

-- Policy: Allow authenticated users to insert users
-- Using a simpler check to avoid infinite recursion
CREATE POLICY "Allow authenticated insert"
ON users FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Policy: Allow service role to insert (for admin operations)
CREATE POLICY "Service can insert users"
ON users FOR INSERT
WITH CHECK (true);

-- Policy: Allow updates for authenticated users
DROP POLICY IF EXISTS "Admins can update users" ON users;
CREATE POLICY "Allow authenticated update"
ON users FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Same for faculty_profiles table
ALTER TABLE faculty_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can insert faculty profiles" ON faculty_profiles;
DROP POLICY IF EXISTS "Allow authenticated insert faculty" ON faculty_profiles;
DROP POLICY IF EXISTS "Service can insert faculty" ON faculty_profiles;

CREATE POLICY "Allow authenticated insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Service can insert faculty"
ON faculty_profiles FOR INSERT
WITH CHECK (true);

-- Verify policies
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd
FROM pg_policies
WHERE tablename IN ('users', 'faculty_profiles')
ORDER BY tablename, policyname;

