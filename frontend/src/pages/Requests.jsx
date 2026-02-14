import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { procurementService } from '../services/procurementService';
import { useAuthStore } from '../store/authStore';
import { Plus } from 'lucide-react';

export default function Requests() {
  const { user } = useAuthStore();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '' });

  useEffect(() => {
    fetchRequests();
  }, [filters, user]);

  const fetchRequests = async () => {
    try {
      const filtersToApply = { ...filters };
      if (user?.role === 'FACULTY') {
        filtersToApply.userId = user.id;
      } else if (user?.role !== 'ADMIN' && user?.departmentId) {
        filtersToApply.departmentId = user.departmentId;
      }

      const data = await procurementService.getRequests(filtersToApply);
      setRequests(data);
    } catch (error) {
      console.error('Failed to fetch requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING_DEPARTMENT_APPROVAL: 'bg-yellow-100 text-yellow-800',
      APPROVED_BY_DEPARTMENT: 'bg-blue-100 text-blue-800',
      REJECTED_BY_DEPARTMENT: 'bg-red-100 text-red-800',
      PO_CREATED: 'bg-purple-100 text-purple-800',
      DELIVERED: 'bg-indigo-100 text-indigo-800',
      GR_CREATED: 'bg-teal-100 text-teal-800',
      PAYMENT_APPROVED: 'bg-green-100 text-green-800',
      COMPLETED: 'bg-gray-100 text-gray-800',
      CANCELLED: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Procurement Requests</h1>
        {user?.role === 'FACULTY' && (
          <Link
            to="/requests/new"
            className="inline-flex items-center px-4 py-2 bg-[#C8102E] text-white rounded-md hover:bg-[#A00D25] transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="mb-4">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All Status</option>
          <option value="PENDING_DEPARTMENT_APPROVAL">Pending Approval</option>
          <option value="APPROVED_BY_DEPARTMENT">Approved</option>
          <option value="PO_CREATED">PO Created</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Request Number
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requests.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No requests found
                </td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {request.request_number}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{request.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(request.status)}`}>
                      {request.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₱{Number(request.total_amount).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(request.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link
                      to={`/requests/${request.id}`}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
