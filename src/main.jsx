import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Studentdashboard from './Studentdashboard.jsx'
import Student from './assets/Student.jsx'
import Demo from './Demo.jsx'
import Login from './Login.jsx'
import LandingPage from './LandingPage.jsx'
import SignupPage from './SignupPage.jsx'
import TeacherDashboard from './TeacherDashboard.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Studentdashboard /> */}
    {/* <Student /> */}
    {/* <Demo /> */}
    {/* <Login /> */}
    {/* <LandingPage /> */}
    {/* <SignupPage /> */}
    {/* <TeacherDashboard /> */}
  </StrictMode>,
)
