import { useNavigate } from 'react-router-dom';
import { Shield, Users, Building2, ArrowRight } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* WMSU Header */}
      <header className="bg-[#C8102E] text-white shadow-lg">
        <div className="bg-[#A00D25] py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
            <div className="flex items-center space-x-4">
              <span>News: University Procurement System</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Phone: 991-1771</span>
              <span>Email: wmsu@wmsu.edu.ph</span>
              <span>ISO 9001-2015</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-full p-2">
              <div className="w-16 h-16 bg-[#C8102E] rounded-full flex items-center justify-center text-white font-bold text-xs text-center">
                WMSU
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold">Western Mindanao State University</h1>
              <p className="text-sm opacity-90">University Procurement System</p>
              <p className="text-xs opacity-75">A Smart Research University by 2040</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to WMSU Procurement System
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Streamlined procurement management for the entire university
          </p>
          <p className="text-sm text-[#C8102E] font-medium">
            Currently Active: BSIT Department • Scalable to All Departments
          </p>
        </div>

        {/* Login Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* User Login Card */}
          <div className="bg-white rounded-lg shadow-xl p-8 border-t-4 border-[#C8102E] hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-center w-16 h-16 bg-[#C8102E] rounded-full mx-auto mb-6">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">
              Faculty & Staff Login
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Access the procurement system as faculty member, department head, or staff.
              Create requests, track status, and manage your procurement needs.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-[#C8102E]" />
                <span>Create procurement requests</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-[#C8102E]" />
                <span>Track request status</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-[#C8102E]" />
                <span>View department requests</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-[#C8102E]" />
                <span>Approve/reject requests (Dept. Head)</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/login?type=user')}
              className="w-full py-3 px-6 bg-[#C8102E] text-white rounded-md hover:bg-[#A00D25] transition-colors font-medium flex items-center justify-center"
            >
              <Users className="h-5 w-5 mr-2" />
              Login as User
            </button>
          </div>

          {/* Admin Login Card */}
          <div className="bg-white rounded-lg shadow-xl p-8 border-t-4 border-blue-600 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mx-auto mb-6">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">
              Administrator Login
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Access administrative features to manage users, departments, vendors,
              and system-wide procurement operations.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                <span>Manage users and roles</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                <span>Manage departments</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                <span>System configuration</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                <span>View all department data</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/login?type=admin')}
              className="w-full py-3 px-6 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
            >
              <Shield className="h-5 w-5 mr-2" />
              Login as Admin
            </button>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
          <div className="flex items-start space-x-4">
            <Building2 className="h-8 w-8 text-[#C8102E] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                University-Wide Procurement System
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                This system serves the entire Western Mindanao State University with a scalable
                architecture that supports all departments. Currently, the BSIT Department is
                the active focus, but the system is ready for expansion to other departments.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 bg-gray-50 rounded">
                  <p className="text-2xl font-bold text-[#C8102E]">1</p>
                  <p className="text-xs text-gray-600 mt-1">Active Department</p>
                  <p className="text-xs font-medium text-gray-900">BSIT</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded">
                  <p className="text-2xl font-bold text-[#C8102E]">∞</p>
                  <p className="text-xs text-gray-600 mt-1">Scalable</p>
                  <p className="text-xs font-medium text-gray-900">All Departments</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded">
                  <p className="text-2xl font-bold text-[#C8102E]">6</p>
                  <p className="text-xs text-gray-600 mt-1">User Roles</p>
                  <p className="text-xs font-medium text-gray-900">Supported</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Need help? Contact: wmsu@wmsu.edu.ph | Phone: 991-1771</p>
          <p className="text-xs text-gray-500 mt-2">
            Western Mindanao State University • A Smart Research University by 2040
          </p>
        </div>
      </div>
    </div>
  );
}

