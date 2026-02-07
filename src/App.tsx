import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import AdminDashboard from './pages/admin/AdminDashboard'
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import PatientDashboard from './pages/patient/PatientDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import AIAssistant from './pages/AIAssistant'
import DoctorsDirectory from './pages/DoctorsDirectory'
import PublicDoctorProfile from './pages/PublicDoctorProfile'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import DoctorRegistration from './pages/auth/DoctorRegistration'
import ForgotPassword from './pages/auth/ForgotPassword'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import BlogList from './pages/BlogList'
import BlogPost from './pages/BlogPost'
import Pharmacy from './pages/services/Pharmacy'
import Lab from './pages/services/Lab'

// Separate component to handle location-based transitions
const AnimatedRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/new-doctor" element={<DoctorRegistration />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/doctors" element={<DoctorsDirectory />} />
        <Route path="/doctors/:id" element={<PublicDoctorProfile />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/services/pharmacy" element={<Pharmacy />} />
        <Route path="/services/lab" element={<Lab />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Doctor Routes */}
        <Route
          path="/doctor/*"
          element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Patient Routes */}
        <Route
          path="/patient/*"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <AnimatedRoutes />
        <Toaster position="top-center" />
      </div>
    </Router>
  )
}

export default App
