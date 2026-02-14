import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { procurementService } from '../services/procurementService';
import { useAuthStore } from '../store/authStore';

export default function RequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [approvalStatus, setApprovalStatus] = useState('');
  const [comments, setComments] = useState('');

  useEffect(() => {
    fetchRequest();
  }, [id]);

  const fetchRequest = async () => {
    try {
      const data = await procurementService.getRequestById(id);
      setRequest(data);
    } catch (error) {
      console.error('Failed to fetch request:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    try {
      await procurementService.approveRequest(id, approvalStatus, comments);
      fetchRequest();
      setApprovalStatus('');
      setComments('');
      alert('Request updated successfully');
    } catch (error) {
      alert(error.message || 'Failed to process approval');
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
      COMPLETED: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!request) {
    return <div className="text-center py-12">Request not found</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate('/requests')}
          className="text-blue-600 hover:text-blue-800 mb-4"
        >
          ← Back to Requests
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Request Details</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-sm text-gray-600">Request Number</p>
            <p className="text-lg font-semibold">{request.request_number}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <span className={`inline-block px-3 py-1 text-sm rounded-full ${getStatusColor(request.status)}`}>
              {request.status.replace(/_/g, ' ')}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-600">Title</p>
            <p className="text-lg">{request.title}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-lg font-semibold">₱{Number(request.total_amount).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Requester</p>
            <p className="text-lg">
              {request.requester?.first_name} {request.requester?.last_name}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Department</p>
            <p className="text-lg">{request.department?.name}</p>
          </div>
        </div>

        {request.description && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Description</p>
            <p className="text-gray-900">{request.description}</p>
          </div>
        )}

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Items</h3>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {request.items?.map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 text-sm">{item.item_name}</td>
                  <td className="px-4 py-3 text-sm">{item.quantity} {item.unit}</td>
                  <td className="px-4 py-3 text-sm">₱{Number(item.unit_price).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm font-semibold">₱{Number(item.total_price).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Approval Section for Department Head */}
        {user?.role === 'DEPARTMENT_HEAD' && request.status === 'PENDING_DEPARTMENT_APPROVAL' && (
          <div className="border-t pt-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Approve/Reject Request</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
                <select
                  value={approvalStatus}
                  onChange={(e) => setApprovalStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select action</option>
                  <option value="APPROVED">Approve</option>
                  <option value="REJECTED">Reject</option>
                  <option value="REVISED">Request Revision</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <button
                onClick={handleApprove}
                disabled={!approvalStatus}
                className="px-4 py-2 bg-[#C8102E] text-white rounded-md hover:bg-[#A00D25] disabled:opacity-50 transition-colors"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {/* Status History */}
        {request.status_history && request.status_history.length > 0 && (
          <div className="border-t pt-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Status History</h3>
            <div className="space-y-2">
              {request.status_history.map((history, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{history.status.replace(/_/g, ' ')}</p>
                    {history.comments && <p className="text-sm text-gray-600">{history.comments}</p>}
                    <p className="text-xs text-gray-500">
                      {new Date(history.changed_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
