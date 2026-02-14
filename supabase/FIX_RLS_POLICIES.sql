-- ============================================
-- FIX RLS POLICIES FOR USERS TABLE
-- ============================================
-- This fixes the 500 error when querying users table
-- ============================================

-- Enable RLS on users table (if not already enabled)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Admins can view all users" ON users;
DROP POLICY IF EXISTS "Users can view own data" ON users;

-- Policy 1: Users can view their own profile
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Policy 2: Admins can view all users
CREATE POLICY "Admins can view all users"
ON users FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM users u
    JOIN roles r ON u.role_id = r.id
    WHERE u.id = auth.uid() AND r.name = 'ADMIN'
  )
);

-- Policy 3: Allow service to insert users (for linking from auth)
-- This allows the anon key to insert when linking users
CREATE POLICY "Service can insert users"
ON users FOR INSERT
WITH CHECK (true);

-- Policy 4: Allow service to update users (for linking/updating)
CREATE POLICY "Service can update users"
ON users FOR UPDATE
USING (true)
WITH CHECK (true);

-- Verify policies were created
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE tablename = 'users';

-- Expected: Should see 4 policies listed

