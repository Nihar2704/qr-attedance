import React, { useState } from 'react';

// NOTE: This component assumes the Tailwind CSS framework is loaded in the main HTML file.
// All styling is applied via Tailwind utility classes.

// ===============================================
// INLINE SVG ICON COMPONENTS
// ===============================================

const ZapIcon = (props) => (
  // App/Title Icon
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

const CheckCircleIcon = (props) => (
  // Checkmark for success confirmation
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

// ===============================================

function Demo() {
  const [formData, setFormData] = useState({
    name: '',
    branch: '',
  });
  const [qrGenerated, setQrGenerated] = useState(false);
  const [scanConfirmed, setScanConfirmed] = useState(false);
  const [attendanceTime, setAttendanceTime] = useState('');

  const commonInputClasses = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Reset status if input changes
    setQrGenerated(false);
    setScanConfirmed(false);
  };

  const handleGenerateQR = (e) => {
    e.preventDefault();
    if (formData.name && formData.branch) {
      setQrGenerated(true);
      setScanConfirmed(false);
    }
  };

  const handleSimulateScan = () => {
    // Simulate scanning the static QR code and marking attendance
    setAttendanceTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    setScanConfirmed(true);
  };

  // Determine which main content block to show
  const renderContent = () => {
    // Stage 3: Attendance Confirmation
    if (scanConfirmed) {
      return (
        <div className="p-6 border border-green-300 bg-green-50 rounded-xl mb-8">
          <CheckCircleIcon className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-green-800 mb-4">Attendance Marked Successfully!</h3>
          <div className="space-y-2 text-left max-w-xs mx-auto text-gray-700">
            <p className="flex justify-between border-b border-green-200 pb-1">
              <span className="font-medium">Name:</span>
              <span>{formData.name}</span>
            </p>
            <p className="flex justify-between border-b border-green-200 pb-1">
              <span className="font-medium">Branch:</span>
              <span>{formData.branch}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium">Time:</span>
              <span className="font-semibold text-green-700">{attendanceTime}</span>
            </p>
          </div>
        </div>
      );
    }

    // Stage 2: QR Code Display
    if (qrGenerated) {
      return (
        <div className="flex flex-col items-center space-y-4 p-6 border border-indigo-200 bg-indigo-50 rounded-lg mb-8">
          <p className="text-sm font-medium text-indigo-700">Static QR Code for Attendance</p>
          <div className="w-40 h-40">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?data=Static+QR+for+Attendance+Demo&size=160x160"
              alt="Static QR Code for Attendance"
              className="w-full h-full border-2 border-gray-300 rounded-lg shadow-md"
            />
          </div>
          <p className="text-xs text-red-600 border border-red-200 bg-red-50 p-2 rounded-md text-center">
            **Note:** This is a static QR code. Click below to simulate scanning it to mark attendance.
          </p>
          <button
            onClick={handleSimulateScan}
            className="w-full max-w-xs bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors"
          >
            Simulate QR Scan
          </button>
        </div>
      );
    }

    // Stage 1: Input Form
    return (
      <form onSubmit={handleGenerateQR} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1 text-left">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className={commonInputClasses}
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1 text-left">
            Branch
          </label>
          <input
            id="branch"
            type="text"
            name="branch"
            value={formData.branch}
            onChange={handleInputChange}
            required
            className={commonInputClasses}
            placeholder="e.g., Computer Science"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-colors disabled:bg-gray-400"
          disabled={!formData.name || !formData.branch}
        >
          Generate QR Code
        </button>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <header className="py-6 border-b border-gray-100 bg-white shadow-sm">
        <div className="text-center flex items-center justify-center space-x-2">
          <ZapIcon className="h-6 w-6 text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-900">QR Attendance Demo</h1>
        </div>
      </header>
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white rounded-xl border border-gray-200 p-8 shadow-lg text-center">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Attendance Simulation</h2>
            <p className="text-gray-600 text-sm">
              Enter details to generate a static QR code and simulate attendance marking.
            </p>
          </div>
          {renderContent()}
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-100 bg-white">
        Demo page for QR-based attendance simulation.
      </footer>
    </div>
  );
}

export default Demo;