import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ArrowLeft, Users, Shield } from 'lucide-react';

export default function Login() {
  const [searchParams] = useSearchParams();
  const loginType = searchParams.get('type') || 'user';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Pre-fill admin email if admin login
    if (loginType === 'admin') {
      setEmail('admin@wmsu.edu.ph');
    }
  }, [loginType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      
      // Check if user is trying to use wrong login type
      if (loginType === 'admin' && result.user?.role !== 'ADMIN') {
        // Admin login but user is not admin
        await logout(); // Log them out immediately
        setError('This account is not authorized for administrator login. Please use Faculty & Staff Login.');
        setLoading(false);
        return;
      }
      
      if (loginType === 'user' && result.user?.role === 'ADMIN') {
        // User login but account is admin
        await logout(); // Log them out immediately
        setError('Administrator accounts must use Administrator Login. Please use the Admin Login option.');
        setLoading(false);
        return;
      }
      
      // Login successful and role matches
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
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

      {/* Login Form */}
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white rounded-lg shadow-xl p-8 border-t-4 border-[#C8102E]">
            {/* Back to Landing */}
            <Link
              to="/"
              className="inline-flex items-center text-sm text-gray-600 hover:text-[#C8102E] mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Link>

            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                {loginType === 'admin' ? (
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-[#C8102E] rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {loginType === 'admin' ? 'Administrator Login' : 'User Login'}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                WMSU University Procurement System
              </p>
              <p className="mt-1 text-xs text-[#C8102E] font-medium">
                Currently Active: BSIT Department
              </p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C8102E] focus:border-[#C8102E] sm:text-sm"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C8102E] focus:border-[#C8102E] sm:text-sm"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#C8102E] hover:bg-[#A00D25] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C8102E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>
            <div className="mt-6 text-center text-xs text-gray-500">
              {loginType === 'admin' ? (
                <p>Admin: admin@wmsu.edu.ph / admin123</p>
              ) : (
                <div className="space-y-1">
                  <p>Default Users:</p>
                  <p>Faculty: faculty@bsit.edu / faculty123</p>
                  <p>Dept Head: depthead@bsit.edu / depthead123</p>
                </div>
              )}
            </div>

            {/* Switch Login Type */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-xs text-gray-600 mb-2">
                {loginType === 'admin' ? 'Not an admin?' : 'Are you an administrator?'}
              </p>
              <Link
                to={loginType === 'admin' ? '/login?type=user' : '/login?type=admin'}
                className="text-sm text-[#C8102E] hover:underline font-medium"
              >
                {loginType === 'admin' ? 'Login as User' : 'Login as Admin'}
              </Link>
            </div>
          </div>

          {/* Footer Info */}
          <div className="text-center text-sm text-gray-600">
            <p>Western Mindanao State University</p>
            <p className="text-xs text-gray-500 mt-1">
              University-Wide Procurement System • Scalable to All Departments
            </p>
            <p className="text-xs text-[#C8102E] font-medium mt-1">
              Initial Focus: BSIT Department
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
