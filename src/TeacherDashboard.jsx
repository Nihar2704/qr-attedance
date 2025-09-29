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

const MapPinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);

const EyeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);

const DownloadIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);

// ===============================================

/**
 * A utility component for rendering the statistical cards.
 * @param {object} props 
 * @param {string} props.title - The title of the stat.
 * @param {string | number} props.value - The numerical value of the stat.
 * @param {React.ElementType} props.Icon - The SVG icon component.
 * @param {string} props.iconColorClass - Tailwind class for icon color.
 */
const StatCard = ({ title, value, Icon, iconColorClass }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md transition-shadow hover:shadow-lg">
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


function TeacherDashboard() {
  // Global Firebase variables are not used in this non-persistent example, but would be initialized here.
  
  const [currentSession, setCurrentSession] = useState({
    subject: '',
    date: '',
    time: '',
    duration: '60'
  });
  const [qrGenerated, setQrGenerated] = useState(false);
  
  const teacherName = "Dr. Sarah Johnson";
  
  // Sample data
  const stats = {
    totalSessions: 45,
    todayAttendance: 28,
    averagePercentage: 87
  };

  const liveAttendance = [
    { rollNo: 'CS101', name: 'John Smith', time: '09:15 AM', location: 'Room 204', status: 'Present' },
    { rollNo: 'CS102', name: 'Emma Wilson', time: '09:17 AM', location: 'Room 204', status: 'Present' },
    { rollNo: 'CS103', name: 'Michael Brown', time: '09:20 AM', location: 'Room 204', status: 'Present' },
    { rollNo: 'CS104', name: 'Sarah Davis', time: '09:22 AM', location: 'Room 204', status: 'Present' }
  ];

  const pastSessions = [
    { date: '2024-01-15', subject: 'Data Structures', present: 32, absent: 8, total: 40 },
    { date: '2024-01-12', subject: 'Algorithms', present: 35, absent: 5, total: 40 },
    { date: '2024-01-10', subject: 'Database Systems', present: 30, absent: 10, total: 40 },
    { date: '2024-01-08', subject: 'Software Engineering', present: 38, absent: 2, total: 40 }
  ];

  const handleInputChange = (field, value) => {
    setCurrentSession(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateQR = () => {
    // Basic validation check
    if (currentSession.subject && currentSession.date && currentSession.time && currentSession.duration) {
      setQrGenerated(true);
      console.log('Generating QR for:', currentSession);
    }
  };

  const handleLogout = () => {
    // Placeholder for actual Firebase logout logic
    console.log('Logout initiated');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header Navbar */}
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
        {/* Welcome Section */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Welcome back, <span className="text-indigo-600">{teacherName.split(' ')[2]}</span>
          </h2>
          <p className="text-lg text-gray-600 mt-2">Ready to start a new session or review past data?</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard 
            title="Total Sessions" 
            value={stats.totalSessions} 
            Icon={CalendarIcon} 
            iconColorClass="text-indigo-600" 
          />
          <StatCard 
            title="Today's Attendance" 
            value={stats.todayAttendance} 
            Icon={UsersIcon} 
            iconColorClass="text-green-600" 
          />
          <StatCard 
            title="Average %" 
            value={`${stats.averagePercentage}%`} 
            Icon={TrendingUpIcon} 
            iconColorClass="text-purple-600" 
          />
        </div>

        {/* Main Content Grid: Create Session & Live Attendance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Create Session Card */}
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Create Session & Generate QR</h3>
            
            <div className="space-y-5">
              
              {/* Subject Input */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  id="subject"
                  type="text"
                  value={currentSession.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-gray-400"
                  placeholder="e.g., Advanced Algorithms"
                />
              </div>

              {/* Date/Time Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    id="date"
                    type="date"
                    value={currentSession.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input
                    id="time"
                    type="time"
                    value={currentSession.time}
                    onChange={(e) => handleInputChange('time', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              {/* Duration Dropdown */}
              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                <select
                  id="duration"
                  value={currentSession.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white"
                >
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                  <option value="180">3 hours</option>
                </select>
              </div>

              {/* QR Generation Button */}
              <button
                onClick={handleGenerateQR}
                disabled={!currentSession.subject || !currentSession.date || !currentSession.time}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg shadow-md transition-all text-lg"
              >
                Generate QR Code
              </button>

              {/* QR Code Placeholder */}
              {qrGenerated && (
                <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200 flex flex-col items-center justify-center space-y-3 animate-pulse">
                  <div className="w-40 h-40 bg-white border-4 border-indigo-200 rounded-lg flex items-center justify-center shadow-inner">
                    <QrCodeIcon className="h-20 w-20 text-indigo-400" />
                  </div>
                  <p className="text-lg font-medium text-gray-700">QR Code is Live!</p>
                  <p className="text-sm text-gray-500">Subject: {currentSession.subject}</p>
                </div>
              )}
            </div>
          </div>

          {/* Live Attendance Table */}
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Live Attendance <span className="text-sm font-normal text-gray-500 ml-2">({liveAttendance.length} students)</span></h3>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tl-lg">Roll No</th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Time</th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Location</th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {liveAttendance.map((record, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{record.rollNo}</td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">{record.name}</td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600 flex items-center">
                        <ClockIcon className="h-3 w-3 mr-1 text-blue-500" />
                        {record.time}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600 flex items-center">
                        <MapPinIcon className="h-3 w-3 mr-1 text-red-500" />
                        {record.location}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {liveAttendance.length === 0 && (
                <p className="text-center py-6 text-gray-500 text-sm">No live attendance records yet.</p>
            )}
          </div>
        </div>

        {/* Past Sessions Table */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Past Sessions History</h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tl-lg">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Present</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Absent</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-lg">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {pastSessions.map((session, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{session.date}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{session.subject}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-green-600 font-semibold">{session.present} / {session.total}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600 font-semibold">{session.absent} / {session.total}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button 
                          title="View Details"
                          className="inline-flex items-center px-3 py-1 text-xs font-medium text-indigo-600 border border-indigo-200 hover:text-white hover:bg-indigo-600 rounded-lg transition-colors shadow-sm"
                        >
                          <EyeIcon className="h-3.5 w-3.5 mr-1" />
                          View
                        </button>
                        <button 
                          title="Export Data"
                          className="inline-flex items-center px-3 py-1 text-xs font-medium text-green-600 border border-green-200 hover:text-white hover:bg-green-600 rounded-lg transition-colors shadow-sm"
                        >
                          <DownloadIcon className="h-3.5 w-3.5 mr-1" />
                          Export
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
