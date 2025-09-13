import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import apiService from '../../services/apiService.js';

export default function AdminLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await apiService.login({
        email: formData.email,
        password: formData.password
      });

      if (result === "Login Successfull" || result.includes("success")) {
        // Store login state (you might want to use a more secure method)
        localStorage.setItem('isAdminLoggedIn', 'true');
        localStorage.setItem('adminEmail', formData.email);
        
        console.log('Admin login successful:', result);
        navigate('/admin/dashboard');
      } else {
        setError(result || 'Login failed');
      }
    } catch (err) {
      console.error('Admin login error:', err);
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 transition-colors duration-300">
      <div className="max-w-md w-full space-y-8 animate-fade-in-up">
        <div className="animate-scale-in" style={{ animationDelay: '200ms' }}>
          <Link to="/" className="flex items-center justify-center gap-2 mb-8">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-500/15 text-green-600 ring-1 ring-inset ring-green-500/30 animate-pulse">
              <span className="h-3 w-3 rounded-sm bg-green-500 shadow-[0_0_12px] shadow-green-500/50" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">SubScribeFlow</span>
          </Link>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Admin Portal
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your admin account
          </p>
          <p className="mt-2 text-center text-sm text-gray-700">
            Looking for user login?{' '}
            <Link to="/user/login" className="font-medium text-green-600 hover:text-green-700">
              Sign in as User
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6 animate-slide-in-left" style={{ animationDelay: '400ms' }} onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded animate-fade-in">
              {error}
            </div>
          )}
          
          <div className="rounded-md shadow-sm space-y-4">
            <div className="animate-slide-in-right" style={{ animationDelay: '600ms' }}>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Admin Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 bg-white rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm hover:border-gray-400 transition-colors hover-lift"
                placeholder="Admin email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="animate-slide-in-right" style={{ animationDelay: '700ms' }}>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 bg-white rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm hover:border-gray-400 transition-colors hover-lift"
                placeholder="Admin password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded bg-white"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-green-600 hover:text-green-700">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <Button 
              type="submit" 
              variant="primary" 
              size="lg" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in as Admin'}
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-400">
              Need admin access?{' '}
              <a href="#" className="font-medium text-green-600 hover:text-green-500">
                Contact support
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}