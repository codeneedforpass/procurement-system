-- ============================================
-- AUTOMATIC USER LINKING TRIGGER
-- ============================================
-- This trigger automatically links auth users to the users table
-- Run this in Supabase SQL Editor
-- ============================================

-- Function to automatically link auth users to users table
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_role_id UUID;
  v_dept_id UUID;
  v_role_name TEXT;
  v_dept_code TEXT;
BEGIN
  -- Get role and department from user metadata
  v_role_name := COALESCE(NEW.raw_user_meta_data->>'role', 'FACULTY');
  v_dept_code := COALESCE(NEW.raw_user_meta_data->>'department_code', 'BSIT');
  
  -- Get role and department IDs
  SELECT id INTO v_role_id FROM roles WHERE name = v_role_name LIMIT 1;
  SELECT id INTO v_dept_id FROM departments WHERE code = v_dept_code LIMIT 1;
  
  -- If role/department not found, use defaults
  IF v_role_id IS NULL THEN
    SELECT id INTO v_role_id FROM roles WHERE name = 'FACULTY' LIMIT 1;
  END IF;
  
  IF v_dept_id IS NULL THEN
    SELECT id INTO v_dept_id FROM departments WHERE code = 'BSIT' LIMIT 1;
  END IF;
  
  -- Insert into users table
  INSERT INTO public.users (id, email, first_name, last_name, role_id, department_id, is_active)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    v_role_id,
    v_dept_id,
    TRUE
  )
  ON CONFLICT (id) DO UPDATE
  SET 
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    role_id = EXCLUDED.role_id,
    department_id = EXCLUDED.department_id,
    is_active = TRUE;
  
  -- Create faculty profile if employee_id exists
  IF NEW.raw_user_meta_data->>'employee_id' IS NOT NULL THEN
    INSERT INTO public.faculty_profiles (user_id, employee_id, position)
    VALUES (
      NEW.id,
      NEW.raw_user_meta_data->>'employee_id',
      COALESCE(NEW.raw_user_meta_data->>'position', 'Faculty')
    )
    ON CONFLICT (user_id) DO UPDATE
    SET 
      employee_id = EXCLUDED.employee_id,
      position = EXCLUDED.position;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Verify trigger was created
SELECT 
  trigger_name,
  event_manipulation,
  event_object_table,
  action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';

