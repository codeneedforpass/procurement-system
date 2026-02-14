import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LogOut, Menu, X, Home, FileText, Plus, Settings, Users, Building2 } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home, roles: ['ALL'] },
    { path: '/requests', label: 'Requests', icon: FileText, roles: ['ALL'] },
    { path: '/requests/new', label: 'New Request', icon: Plus, roles: ['FACULTY', 'ADMIN'] },
    { path: '/departments', label: 'Departments', icon: Building2, roles: ['ADMIN'] },
    { path: '/admin', label: 'Admin Panel', icon: Settings, roles: ['ADMIN'] }
  ];

  const canAccess = (roles) => {
    if (roles.includes('ALL')) return true;
    return user && roles.includes(user.role);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* WMSU Header */}
      <header className="bg-[#C8102E] text-white shadow-lg">
        {/* Top Bar */}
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

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white rounded-full p-2">
                <div className="w-16 h-16 bg-[#C8102E] rounded-full flex items-center justify-center text-white font-bold text-xs text-center">
                  WMSU
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold">Western Mindanao State University</h1>
                <p className="text-sm opacity-90">University Procurement System</p>
                <p className="text-xs opacity-75">
                  Currently Active: BSIT Department • Scalable to All Departments
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <div className="bg-white/10 px-3 py-1 rounded text-xs">QS STARS™ RATING</div>
              <div className="bg-white/10 px-3 py-1 rounded text-xs">ISO 9001:2015</div>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="bg-[#A00D25] border-t border-red-800">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-12">
              <div className="flex items-center space-x-1">
                <Link
                  to="/dashboard"
                  className="px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/requests"
                  className="px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Requests
                </Link>
                {user?.role === 'ADMIN' && (
                  <>
                    <Link
                      to="/departments"
                      className="px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors"
                    >
                      Departments
                    </Link>
                    <Link
                      to="/admin"
                      className="px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors"
                    >
                      Admin
                    </Link>
                  </>
                )}
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-xs opacity-90">
                  {user?.department && (
                    <span className="mr-3">Dept: {user.department}</span>
                  )}
                </div>
                <span className="text-sm">
                  {user?.firstName} {user?.lastName} ({user?.role})
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r shadow-lg transform transition-transform duration-200 ease-in-out lg:translate-x-0`}
        >
          <div className="h-full flex flex-col">
            <div className="p-4 border-b bg-gray-50">
              <h2 className="font-semibold text-gray-900">Navigation</h2>
              {user?.department && (
                <p className="text-xs text-gray-600 mt-1">Department: {user.department}</p>
              )}
            </div>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navItems
                .filter((item) => canAccess(item.roles))
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-red-50 hover:text-[#C8102E] transition-colors"
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
            </nav>
            <div className="p-4 border-t bg-gray-50">
              <div className="text-xs text-gray-600">
                <p className="font-semibold">WMSU Procurement</p>
                <p className="mt-1">University-Wide System</p>
                <p className="mt-1 text-[#C8102E]">Focus: BSIT Department</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed top-24 left-4 z-50 p-2 bg-[#C8102E] text-white rounded-md shadow-lg"
        >
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
