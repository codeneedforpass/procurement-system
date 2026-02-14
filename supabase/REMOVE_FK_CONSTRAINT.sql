-- ============================================
-- REMOVE FOREIGN KEY CONSTRAINT ON USERS.ID
-- ============================================
-- This allows creating users in the database without requiring
-- them to exist in auth.users first
-- Run this in Supabase SQL Editor
-- ============================================

-- Check current foreign key constraints
SELECT
  tc.constraint_name,
  tc.table_name,
  kcu.column_name,
  ccu.table_name AS foreign_table_name,
  ccu.column_name AS foreign_column_name
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY'
  AND tc.table_name = 'users'
  AND kcu.column_name = 'id';

-- Drop the foreign key constraint if it exists
ALTER TABLE users 
DROP CONSTRAINT IF EXISTS users_id_fkey;

-- Verify constraint was removed
SELECT
  tc.constraint_name,
  tc.table_name,
  kcu.column_name
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY'
  AND tc.table_name = 'users'
  AND kcu.column_name = 'id';

-- Expected: Should return no rows (constraint removed)

