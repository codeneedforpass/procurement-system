-- ============================================
-- SUPABASE FUNCTION TO CREATE USER
-- ============================================
-- This function creates a user in auth and links to database
-- Requires Supabase service role key (admin access)
-- ============================================

-- Create function to create user (requires admin privileges)
-- Note: This needs to be run with service role key
CREATE OR REPLACE FUNCTION create_user_with_profile(
  p_email TEXT,
  p_password TEXT,
  p_first_name TEXT,
  p_last_name TEXT,
  p_employee_id TEXT,
  p_position TEXT,
  p_role_name TEXT,
  p_department_code TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID;
  v_role_id UUID;
  v_dept_id UUID;
  v_result JSONB;
BEGIN
  -- Get role ID
  SELECT id INTO v_role_id FROM roles WHERE name = p_role_name;
  IF v_role_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Invalid role');
  END IF;

  -- Get department ID
  SELECT id INTO v_dept_id FROM departments WHERE code = p_department_code;
  IF v_dept_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Invalid department');
  END IF;

  -- Note: Creating auth user requires Supabase Admin API
  -- This function assumes the auth user is already created
  -- You'll need to use Supabase Admin API or Edge Function for auth user creation
  
  RETURN jsonb_build_object(
    'success', true,
    'message', 'User profile ready. Auth user must be created via Admin API.',
    'sql', format('
      INSERT INTO users (id, email, first_name, last_name, role_id, department_id, is_active)
      SELECT 
        au.id,
        %L,
        %L,
        %L,
        %L,
        %L,
        TRUE
      FROM auth.users au
      WHERE au.email = %L
      ON CONFLICT (id) DO UPDATE
      SET 
        email = EXCLUDED.email,
        first_name = EXCLUDED.first_name,
        last_name = EXCLUDED.last_name,
        role_id = EXCLUDED.role_id,
        department_id = EXCLUDED.department_id;
    ', p_email, p_first_name, p_last_name, v_role_id, v_dept_id, p_email)
  );
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION create_user_with_profile TO authenticated;

