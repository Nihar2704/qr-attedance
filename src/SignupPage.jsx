import React, { useState } from 'react';

// NOTE: This component provides a clean, minimal Sign Up interface with role selection.

// ===============================================
// INLINE SVG ICON COMPONENT
// ===============================================

const ZapIcon = (props) => (
  // Simple lightning bolt/app icon for branding consistency
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

const UserPlusIcon = (props) => (
  // User plus icon for sign-up
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
);

// ===============================================

function SignupPage() {
  const [role, setRole] = useState('Student');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    rollNo: '', // Student specific
    section: '', // Student specific
    subjectName: '', // Teacher specific
  });

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    // Optionally clear role-specific data when switching roles
    setFormData(prev => ({ 
      ...prev,
      rollNo: '',
      section: '',
      subjectName: ''
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log(`Attempting Sign Up as ${role} with data:`, formData);
    // In a real app, this is where registration logic would go
  };

  const commonInputClasses = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors";

  const renderRoleSpecificFields = () => {
    if (role === 'Student') {
      return (
        <>
          <div>
            <label htmlFor="rollNo" className="block text-sm font-medium text-gray-700 mb-1 text-left">
              Roll Number
            </label>
            <input
              id="rollNo"
              type="text"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleInputChange}
              required
              className={commonInputClasses}
              placeholder="e.g., CS20221001"
            />
          </div>
          <div>
            <label htmlFor="section" className="block text-sm font-medium text-gray-700 mb-1 text-left">
              Section
            </label>
            <input
              id="section"
              type="text"
              name="section"
              value={formData.section}
              onChange={handleInputChange}
              required
              className={commonInputClasses}
              placeholder="e.g., A or B"
            />
          </div>
        </>
      );
    } else {
      return (
        <div>
          <label htmlFor="subjectName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
            Subject Name
          </label>
          <input
            id="subjectName"
            type="text"
            name="subjectName"
            value={formData.subjectName}
            onChange={handleInputChange}
            required
            className={commonInputClasses}
            placeholder="e.g., Computer Science 101"
          />
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
      {/* 1. Header (Centered Title) */}
      <header className="py-6 border-b border-gray-100 bg-white shadow-sm">
        <div className="text-center flex items-center justify-center space-x-2">
            <ZapIcon className="h-6 w-6 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">QR Attendance Sign Up</h1>
        </div>
      </header>

      {/* Main Content Area - Centered Sign Up Form */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-8 shadow-lg">
          
          <div className="text-center mb-6">
            <UserPlusIcon className="h-10 w-10 text-indigo-600 mx-auto mb-2" />
            <h2 className="text-xl font-semibold text-gray-800">Create a New Account</h2>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            
            {/* Role Selection (Segmented Control) */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
              {['Student', 'Teacher'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleChange(r)}
                  className={`w-1/2 py-2 text-sm font-semibold rounded-lg transition-all 
                              ${role === r ? 'bg-white shadow text-indigo-600' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Sign up as {r}
                </button>
              ))}
            </div>

            {/* Common Inputs */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className={commonInputClasses}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className={commonInputClasses}
                placeholder="Enter your email"
              />
            </div>
            
            {/* Role Specific Fields */}
            {renderRoleSpecificFields()}
            
            {/* Password Input (Common to both) */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                required
                className={commonInputClasses}
                placeholder="Create a password"
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-colors mt-6"
            >
              Sign Up
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center text-sm">
            <p className="text-gray-600">
              Already have an account? 
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                Login
              </a>
            </p>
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

export default SignupPage;
