import React, { useState } from 'react';



const ZapIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

const LogOutIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
);

const CalendarIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const UsersIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

const TrendingUpIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

const QrCodeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="8" height="8" rx="1"></rect><rect x="14" y="2" width="8" height="8" rx="1"></rect><rect x="2" y="14" width="8" height="8" rx="1"></rect><path d="M15 15h4v4h-4z"></path><path d="M18 10h.01"></path><path d="M18 14h.01"></path><path d="M14 18h.01"></path></svg>
);

const ClockIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

// ===============================================

/**
 * A utility component for rendering the statistical cards.
 */
const StatCard = ({ title, value, Icon, iconColorClass }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm transition-shadow hover:shadow-md">
    <div className="flex items-center">
      <div className={`p-3 rounded-full ${iconColorClass} bg-opacity-10`}>
        <Icon className={`h-6 w-6 ${iconColorClass}`} />
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-extrabold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  </div>
);

/**
 * Dedicated component for displaying core student profile details.
 */
const ProfileCard = ({ studentName, studentRollNo, studentBranch, studentSection }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md h-full">
    <h3 className="text-xl font-bold text-indigo-600 mb-4 border-b border-gray-100 pb-2">Student Profile</h3>
    <div className="space-y-3">
      <ProfileDetail label="Name" value={studentName} />
      <ProfileDetail label="Roll Number" value={studentRollNo} />
      <ProfileDetail label="Branch" value={studentBranch} />
      <ProfileDetail label="Section" value={studentSection} />
    </div>
  </div>
);

/**
 * Utility for clean profile detail display.
 */
const ProfileDetail = ({ label, value }) => (
  <div className="flex justify-between items-center py-1">
    <span className="text-sm font-medium text-gray-500">{label}:</span>
    <span className="text-base font-semibold text-gray-900">{value}</span>
  </div>
);

function Student() {
  
  // Student Identity
  const studentName = "John Smith";
  const studentRollNo = "CS101";
  const studentBranch = "Computer Science";
  const studentSection = "A";

  // Attendance Summary Data
  const attendanceSummary = {
    totalClasses: 50,
    classesAttended: 42,
  };
  const attendancePercentage = Math.round((attendanceSummary.classesAttended / attendanceSummary.totalClasses) * 100);

  // Recent Attendance Records Data
  const recentAttendance = [
    { date: '2025-09-28', subject: 'Advanced Algorithms', time: '09:15 AM', status: 'Present' },
    { date: '2025-09-26', subject: 'Database Systems', time: '11:00 AM', status: 'Absent' },
    { date: '2025-09-25', subject: 'Advanced Algorithms', time: '09:15 AM', status: 'Present' },
    { date: '2025-09-24', subject: 'Software Engineering', time: '02:00 PM', status: 'Present' },
    { date: '2025-09-23', subject: 'Database Systems', time: '11:00 AM', status: 'Present' },
    { date: '2025-09-22', subject: 'Data Structures', time: '09:15 AM', status: 'Absent' },
  ];
  
  // Handler for the primary action button
  const handleScanQR = () => {
    // Placeholder for opening camera/scanner modal
    console.log('Scan QR clicked: Initiating camera for attendance...');
  };

  const handleLogout = () => {
    console.log('Logout initiated');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header Navbar (1) */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ZapIcon className="h-6 w-6 text-indigo-600" />
            <h1 className="text-xl font-bold text-gray-900">QR Attendance</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-3 py-1.5 text-gray-600 border border-gray-300 hover:text-indigo-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
          >
            <LogOutIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        
        {/* Main Title / Context */}
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Hello, <span className="text-indigo-600">{studentName.split(' ')[0]}</span>!
          </h2>
          <p className="text-lg text-gray-600 mt-1">Your quick access portal for attendance tracking.</p>
        </div>

        {/* Profile Card (2) & Scan QR Section (3) - Side by Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Student Profile Card (2/3rds width on desktop) */}
          <div className="lg:col-span-2">
            <ProfileCard 
              studentName={studentName}
              studentRollNo={studentRollNo}
              studentBranch={studentBranch}
              studentSection={studentSection}
            />
          </div>

          {/* Scan QR Section (1/3rd width on desktop) */}
          <div className="lg:col-span-1 flex items-center h-full">
            <button
              onClick={handleScanQR}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-6 px-6 rounded-xl shadow-md transition-all text-lg flex flex-col items-center justify-center space-y-2 h-full"
              title="Click to scan the session QR code"
            >
              <QrCodeIcon className="h-8 w-8" />
              <span className="text-xl">Scan QR Code</span>
            </button>
          </div>
        </div>

        {/* Attendance Tracker (4) */}
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Attendance Tracker</h3>
        
        {/* Attendance Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard 
            title="Total Classes" 
            value={attendanceSummary.totalClasses} 
            Icon={CalendarIcon} 
            iconColorClass="text-indigo-600" 
          />
          <StatCard 
            title="Classes Attended" 
            value={attendanceSummary.classesAttended} 
            Icon={UsersIcon} 
            iconColorClass="text-green-600" 
          />
          <StatCard 
            title="Attendance %" 
            value={`${attendancePercentage}%`} 
            Icon={TrendingUpIcon} 
            iconColorClass={attendancePercentage < 75 ? "text-red-600" : "text-purple-600"} 
          />
        </div>

        {/* Recent Attendance Table */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Attendance History</h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tl-lg">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Time</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {recentAttendance.map((record, index) => {
                  const isPresent = record.status === 'Present';
                  return (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{record.date}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{record.subject}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 flex items-center">
                        <ClockIcon className="h-3 w-3 mr-1 text-blue-500" />
                        {record.time}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${isPresent ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {isPresent ? '✅ Present' : '❌ Absent'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {recentAttendance.length === 0 && (
              <p className="text-center py-6 text-gray-500 text-sm">No recent attendance records found.</p>
          )}
        </div>
        
        {/* Removed the Attendance Trend Chart to keep the design more minimal and practical, focusing on required data. */}
      </div>
    </div>
  );
}

export default Student;
