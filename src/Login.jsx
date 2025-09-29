import React, { useState } from 'react';

// NOTE: This component is a standalone, minimal Login Page for the QR Attendance system.

// ===============================================
// INLINE SVG ICON COMPONENTS
// ===============================================

const ZapIcon = (props) => (
  // Simple lightning bolt/app icon
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

const UserIcon = (props) => (
  // Simple user icon for profile/login
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

// ===============================================

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'Student', // Default role
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Attempting login with:', formData);
    // In a real app, this is where Firebase Auth logic would go
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
      {/* 1. Header (Centered Title) */}
      <header className="py-6 border-b border-gray-100 bg-white shadow-sm">
        <div className="text-center flex items-center justify-center space-x-2">
            <ZapIcon className="h-6 w-6 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">QR Attendance Login</h1>
        </div>
      </header>

      {/* Main Content Area - Centered Login Form */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-8 shadow-lg">
          
          <div className="text-center mb-6">
            <UserIcon className="h-10 w-10 text-indigo-600 mx-auto mb-2" />
            <h2 className="text-xl font-semibold text-gray-800">Sign in to your account</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Input: Email / Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Email / Username
              </label>
              <input
                id="username"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Enter your email or username"
              />
            </div>

            {/* Input: Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Enter your password"
              />
            </div>

            {/* 3. Role Selection */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Select Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="Student">Student</option>
                <option value="Teacher">Teacher</option>
              </select>
            </div>


            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-colors disabled:bg-gray-400"
            >
              Login
            </button>
          </form>

          {/* 4. Footer Links */}
          <div className="mt-6 space-y-2 text-center text-sm">
            <p className="text-gray-600">
              Don’t have an account? 
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                Sign up
              </a>
            </p>
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
              Forgot password?
            </a>
          </div>
        </div>
      </main>
      
      {/* Standard Footer */}
      <footer className="py-3 text-center text-xs text-gray-400">
        © 2024 QR Attendance System.
      </footer>
    </div>
  );
}

export default Login;
