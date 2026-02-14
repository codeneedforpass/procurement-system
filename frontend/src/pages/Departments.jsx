import { useEffect, useState } from 'react';
import { procurementService } from '../services/procurementService';
import { Building2, Users, FileText, CheckCircle } from 'lucide-react';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const data = await procurementService.getDepartments();
      setDepartments(data);
    } catch (error) {
      console.error('Failed to fetch departments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  const activeDept = departments.find((d) => d.code === 'BSIT');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Department Management</h1>
        <p className="text-sm text-gray-600 mt-1">
          University-Wide Procurement System • Manage All Departments
        </p>
      </div>

      {/* Current Focus */}
      {activeDept && (
        <div className="bg-gradient-to-r from-[#C8102E] to-[#A00D25] text-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Currently Active Department</span>
              </div>
              <h2 className="text-2xl font-bold">{activeDept.name}</h2>
              <p className="text-sm opacity-90 mt-1">Code: {activeDept.code}</p>
              {activeDept.description && (
                <p className="text-sm opacity-80 mt-2">{activeDept.description}</p>
              )}
            </div>
            <div className="text-right">
              <div className="bg-white/20 rounded-lg p-4">
                <p className="text-2xl font-bold">{activeDept._count?.users || 0}</p>
                <p className="text-sm opacity-90">Users</p>
              </div>
              <div className="bg-white/20 rounded-lg p-4 mt-2">
                <p className="text-2xl font-bold">{activeDept._count?.procurement_requests || 0}</p>
                <p className="text-sm opacity-90">Requests</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Departments */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">All Departments</h2>
          <p className="text-sm text-gray-600 mt-1">
            System is scalable to add more departments
          </p>
        </div>
        <div className="p-6">
          {departments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No departments found</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept) => (
                <div
                  key={dept.id}
                  className={`border-2 rounded-lg p-4 hover:shadow-md transition-shadow ${
                    dept.code === 'BSIT'
                      ? 'border-[#C8102E] bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Building2
                        className={`h-5 w-5 ${
                          dept.code === 'BSIT' ? 'text-[#C8102E]' : 'text-gray-400'
                        }`}
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{dept.name}</h3>
                        <p className="text-xs text-gray-600">Code: {dept.code}</p>
                      </div>
                    </div>
                    {dept.code === 'BSIT' && (
                      <span className="px-2 py-1 text-xs bg-[#C8102E] text-white rounded">
                        Active
                      </span>
                    )}
                  </div>
                  {dept.description && (
                    <p className="text-sm text-gray-600 mb-3">{dept.description}</p>
                  )}
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{dept._count?.users || 0} users</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FileText className="h-4 w-4" />
                      <span>{dept._count?.procurement_requests || 0} requests</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded ${
                        dept.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {dept.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <div className="flex">
          <div className="flex-shrink-0">
            <Building2 className="h-5 w-5 text-blue-500" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">System Scalability</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                This procurement system is designed to support all university departments.
                Currently, the BSIT Department is the active focus, but the system architecture
                allows for easy expansion to other departments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
