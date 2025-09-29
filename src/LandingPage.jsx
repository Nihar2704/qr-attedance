import React, { useState } from 'react';

// NOTE: This component is a minimal Landing/Action Page for the QR Attendance system,
// guiding the user to Login, Sign Up, or Demo.

// ===============================================
// INLINE SVG ICON COMPONENT
// ===============================================

const ZapIcon = (props) => (
  // Simple lightning bolt/app icon
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

// ===============================================

function LandingPage() {
  // Mock navigation handlers - in a real app, these would change the view or route
  const handleNavigate = (action) => {
    console.log(`Navigating to: ${action}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
      {/* 1. Header (Centered Title) */}
      <header className="py-6 border-b border-gray-100 bg-white shadow-sm">
        <div className="text-center flex items-center justify-center space-x-2">
            <ZapIcon className="h-6 w-6 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">QR Attendance</h1>
        </div>
      </header>

      {/* Main Content Area - Centered Action Buttons */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-8 shadow-lg text-center">
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome to the Attendance System</h2>
            <p className="text-gray-600">Choose an action to proceed.</p>
          </div>
          
          {/* 2. Action Section (Buttons) - Now Column Wise */}
          <div className="flex flex-col space-y-4">
            
            {/* Primary Button: Login */}
            <button
              onClick={() => handleNavigate('Login')}
              // w-full and rounded-lg applied
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors"
            >
              Login
            </button>
            
            {/* Secondary Button: Sign Up */}
            <button
              onClick={() => handleNavigate('Sign Up')}
              // w-full and rounded-lg applied
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Sign Up
            </button>
            
            {/* Outline Button: Try Demo */}
            <button
              onClick={() => handleNavigate('Demo')}
              // w-full and rounded-lg applied
              className="w-full border-2 border-indigo-500 text-indigo-600 hover:bg-indigo-50 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Try Demo
            </button>
          </div>
        </div>
      </main>
      
      {/* 3. Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-100 bg-white">
        Use **Login/Signup** for full features or **Try Demo** without an account.
      </footer>
    </div>
  );
}

export default LandingPage;
