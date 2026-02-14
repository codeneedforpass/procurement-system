import { supabase } from '../lib/supabase';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const userService = {
  // Automatically create user and save directly to Supabase database
  async createUser(userData) {
    // Generate email if not provided
    const email = userData.email || `${userData.employeeId.toLowerCase()}@wmsu.edu.ph`;

    try {
      // Step 1: Get role and department IDs
      const { data: roleData, error: roleError } = await supabase
        .from('roles')
        .select('id')
        .eq('name', userData.role)
        .single();

      if (roleError || !roleData) {
        throw new Error(`Invalid role: ${userData.role}`);
      }

      const { data: deptData, error: deptError } = await supabase
        .from('departments')
        .select('id')
        .eq('code', userData.departmentCode)
        .single();

      if (deptError || !deptData) {
        throw new Error(`Invalid department: ${userData.departmentCode}`);
      }

      // Step 2: Create auth user FIRST (required for login)
      const serviceRoleKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY;
      let authUserId = null;

      if (serviceRoleKey) {
        try {
          const response = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${serviceRoleKey}`,
              'apikey': serviceRoleKey
            },
            body: JSON.stringify({
              email,
              password: userData.password,
              email_confirm: true, // Auto-confirm so user can login immediately
              user_metadata: {
                first_name: userData.firstName,
                last_name: userData.lastName,
                employee_id: userData.employeeId,
                position: userData.position,
                role: userData.role,
                department_code: userData.departmentCode
              }
            })
          });

          const result = await response.json();
          if (response.ok && result.id) {
            authUserId = result.id;
          } else {
            throw new Error(result.error?.message || 'Failed to create auth user');
          }
        } catch (error) {
          console.error('Failed to create auth user:', error);
          throw new Error(
            `Cannot create user without auth account. ` +
            `Please add VITE_SUPABASE_SERVICE_ROLE_KEY to your .env file. ` +
            `Get it from: Supabase Dashboard → Settings → API → service_role key. ` +
            `Error: ${error.message}`
          );
        }
      } else {
        // If no service key, throw error - user needs auth account to login
        throw new Error(
          'Service role key is required to create users that can log in. ' +
          'Please add VITE_SUPABASE_SERVICE_ROLE_KEY to your .env file. ' +
          'Get it from: Supabase Dashboard → Settings → API → service_role key'
        );
      }

      // Step 4: Insert into users table (use upsert to handle conflicts)
      const { data: userDataResult, error: userError } = await supabase
        .from('users')
        .upsert({
          id: authUserId,
          email,
          first_name: userData.firstName,
          last_name: userData.lastName,
          role_id: roleData.id,
          department_id: deptData.id,
          is_active: true
        }, {
          onConflict: 'email'
        })
        .select();

      if (userError) {
        throw new Error(`Failed to create/update user: ${userError.message}`);
      }

      // Get the created/updated user (first result from upsert)
      const savedUser = userDataResult && userDataResult[0] ? userDataResult[0] : null;
      
      if (!savedUser) {
        throw new Error('Failed to save user: No data returned');
      }

      // Step 5: Create faculty profile if employee ID provided
      if (userData.employeeId) {
        const { error: profileError } = await supabase
          .from('faculty_profiles')
          .upsert({
            user_id: savedUser.id,
            employee_id: userData.employeeId,
            position: userData.position
          }, {
            onConflict: 'user_id'
          });

        if (profileError) {
          console.warn('Failed to create faculty profile:', profileError);
          // Don't throw - user is already created
        }
      }

      return {
        success: true,
        user: {
          id: savedUser.id,
          email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          employeeId: userData.employeeId,
          position: userData.position,
          role: userData.role,
          departmentCode: userData.departmentCode
        },
        message: 'User created successfully! They can now log in with their email and password.'
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error(error.message || 'Failed to save user to database');
    }
  },

  // Try Edge Function as fallback
  async tryEdgeFunction(userData, email) {
    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/create-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          email,
          password: userData.password,
          firstName: userData.firstName,
          lastName: userData.lastName,
          employeeId: userData.employeeId,
          position: userData.position,
          role: userData.role,
          departmentCode: userData.departmentCode
        })
      });

      const result = await response.json();

      if (response.ok) {
        return {
          success: true,
          user: result.user || {
            id: result.id,
            email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            employeeId: userData.employeeId,
            position: userData.position,
            role: userData.role,
            departmentCode: userData.departmentCode
          },
          message: 'User created successfully!'
        };
      } else {
        throw new Error(result.error || 'Edge Function failed');
      }
    } catch (error) {
      // Edge Function not available
      return null;
    }
  },

  // Create user profile after auth user is created
  async linkUserToDatabase(authUserId, userData) {
    try {
      const { data: roleData } = await supabase
        .from('roles')
        .select('id')
        .eq('name', userData.role)
        .single();

      const { data: deptData } = await supabase
        .from('departments')
        .select('id')
        .eq('code', userData.departmentCode)
        .single();

      // Insert into users table
      const { data, error } = await supabase
        .from('users')
        .insert({
          id: authUserId,
          email: userData.email,
          first_name: userData.firstName,
          last_name: userData.lastName,
          role_id: roleData.id,
          department_id: deptData.id,
          is_active: true
        })
        .select()
        .single();

      if (error) throw error;

      // Create faculty profile if employee ID provided
      if (userData.employeeId) {
        await supabase
          .from('faculty_profiles')
          .insert({
            user_id: authUserId,
            employee_id: userData.employeeId,
            position: userData.position
          });
      }

      return { success: true, user: data };
    } catch (error) {
      console.error('Error linking user:', error);
      throw error;
    }
  },

  // Get roles for dropdown
  async getRoles() {
    const { data, error } = await supabase
      .from('roles')
      .select('id, name, description')
      .order('name');

    if (error) throw error;
    return data || [];
  },

  // Get departments/courses for dropdown
  async getDepartments() {
    const { data, error } = await supabase
      .from('departments')
      .select('id, name, code, description')
      .eq('is_active', true)
      .order('name');

    if (error) throw error;
    return data || [];
  }
};

