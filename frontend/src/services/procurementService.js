import { supabase } from '../lib/supabase';

export const procurementService = {
  // Requests
  async getRequests(filters = {}) {
    let query = supabase
      .from('procurement_requests')
      .select(`
        *,
        requester:users!procurement_requests_requester_id_fkey(id, first_name, last_name, email),
        department:departments(id, name, code),
        items:request_items(*),
        status_history:status_history(*),
        approvals:approvals(*, approver:users!approvals_approver_id_fkey(id, first_name, last_name))
      `)
      .order('created_at', { ascending: false });

    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    if (filters.departmentId) {
      query = query.eq('department_id', filters.departmentId);
    }
    if (filters.userId) {
      query = query.eq('requester_id', filters.userId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async getRequestById(id) {
    const { data, error } = await supabase
      .from('procurement_requests')
      .select(`
        *,
        requester:users!procurement_requests_requester_id_fkey(id, first_name, last_name, email),
        department:departments(id, name, code),
        items:request_items(*),
        status_history:status_history(*),
        approvals:approvals(*, approver:users!approvals_approver_id_fkey(id, first_name, last_name)),
        purchase_orders:purchase_orders(*, vendor:vendors(*), created_by:users!purchase_orders_created_by_id_fkey(id, first_name, last_name)),
        documents:documents(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async createRequest(requestData) {
    const { data: user } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    // Get user's department
    const { data: userProfile } = await supabase
      .from('users')
      .select('department_id')
      .eq('id', user.user.id)
      .single();

    // Generate request number
    const { count } = await supabase
      .from('procurement_requests')
      .select('*', { count: 'exact', head: true });

    const requestNumber = `PR-${new Date().getFullYear()}-${String((count || 0) + 1).padStart(6, '0')}`;

    // Calculate total
    const totalAmount = requestData.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );

    // Create request
    const { data: request, error } = await supabase
      .from('procurement_requests')
      .insert({
        request_number: requestNumber,
        title: requestData.title,
        description: requestData.description,
        priority: requestData.priority,
        total_amount: totalAmount,
        requester_id: user.user.id,
        department_id: userProfile?.department_id,
        status: 'PENDING_DEPARTMENT_APPROVAL'
      })
      .select()
      .single();

    if (error) throw error;

    // Create items
    const items = requestData.items.map(item => ({
      request_id: request.id,
      item_name: item.itemName,
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unitPrice,
      total_price: item.quantity * item.unitPrice,
      unit: item.unit
    }));

    const { error: itemsError } = await supabase
      .from('request_items')
      .insert(items);

    if (itemsError) throw itemsError;

    // Create status history
    await supabase
      .from('status_history')
      .insert({
        request_id: request.id,
        status: 'PENDING_DEPARTMENT_APPROVAL',
        changed_by: user.user.id
      });

    return request;
  },

  async approveRequest(requestId, status, comments) {
    const { data: user } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    // Create approval
    const { error: approvalError } = await supabase
      .from('approvals')
      .insert({
        request_id: requestId,
        approver_id: user.user.id,
        status: status,
        comments: comments
      });

    if (approvalError) throw approvalError;

    // Update request status
    let newStatus = 'PENDING_DEPARTMENT_APPROVAL';
    if (status === 'APPROVED') {
      newStatus = 'APPROVED_BY_DEPARTMENT';
    } else if (status === 'REJECTED') {
      newStatus = 'REJECTED_BY_DEPARTMENT';
    }

    const { error: updateError } = await supabase
      .from('procurement_requests')
      .update({ status: newStatus })
      .eq('id', requestId);

    if (updateError) throw updateError;

    // Create status history
    await supabase
      .from('status_history')
      .insert({
        request_id: requestId,
        status: newStatus,
        comments: comments,
        changed_by: user.user.id
      });

    return { success: true };
  },

  // Dashboard stats
  async getDashboardStats(userId, userRole, departmentId) {
    let query = supabase
      .from('procurement_requests')
      .select('status', { count: 'exact', head: false });

    if (userRole === 'FACULTY') {
      query = query.eq('requester_id', userId);
    } else if (userRole !== 'ADMIN' && departmentId) {
      query = query.eq('department_id', departmentId);
    }

    const { data, error } = await query;
    if (error) throw error;

    const stats = {
      totalRequests: data.length,
      pendingRequests: data.filter(r => r.status === 'PENDING_DEPARTMENT_APPROVAL').length,
      approvedRequests: data.filter(r => r.status === 'APPROVED_BY_DEPARTMENT').length,
      completedRequests: data.filter(r => r.status === 'COMPLETED').length
    };

    // Get recent requests
    let recentQuery = supabase
      .from('procurement_requests')
      .select(`
        id,
        request_number,
        title,
        status,
        created_at,
        requester:users!procurement_requests_requester_id_fkey(first_name, last_name),
        department:departments(name)
      `)
      .order('created_at', { ascending: false })
      .limit(5);

    if (userRole === 'FACULTY') {
      recentQuery = recentQuery.eq('requester_id', userId);
    } else if (userRole !== 'ADMIN' && departmentId) {
      recentQuery = recentQuery.eq('department_id', departmentId);
    }

    const { data: recentRequests } = await recentQuery;

    return { stats, recentRequests: recentRequests || [] };
  },

  // Users
  async getUsers(filters = {}) {
    let query = supabase
      .from('users')
      .select(`
        id,
        email,
        first_name,
        last_name,
        is_active,
        created_at,
        role:roles(name, description),
        department:departments(name, code),
        faculty_profile:faculty_profiles(employee_id, position)
      `)
      .order('created_at', { ascending: false });

    if (filters.role) {
      query = query.eq('role.name', filters.role);
    }
    if (filters.departmentId) {
      query = query.eq('department_id', filters.departmentId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // Departments
  async getDepartments() {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (error) throw error;
    return data || [];
  }
};

