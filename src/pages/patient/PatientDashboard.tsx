import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import {
  LayoutDashboard, User, CalendarCheck, Wallet,
  FileText, Settings, LogOut, Heart, Menu, X, MessageSquare, Star, HelpCircle
} from 'lucide-react'

import PatientOverview from './PatientOverview'
import PatientProfile from './PatientProfile'
import PatientAppointments from './PatientAppointments'
import PatientWallet from './PatientWallet'
import PatientMedicalRecord from './PatientMedicalRecord'
import PatientChat from './PatientChat'
import PatientFavorites from './PatientFavorites'
import PatientSettings from './PatientSettings'
import PatientHelp from './PatientHelp'
import PatientHome from './PatientHome'
import PatientSearch from './PatientSearch'
import PatientConsultations from './PatientConsultations'
import PatientPayments from './PatientPayments'
import { useState } from 'react'

const PatientDashboard = () => {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const menuItems = [
    { path: '/patient/profile', label: 'الملف الشخصي', icon: User },
    { path: '/patient/appointments', label: 'إدارة المواعيد', icon: CalendarCheck },
    { path: '/patient/wallet', label: 'إدارة المحفظة', icon: Wallet },
    { path: '/patient/medical-record', label: 'السجل', icon: FileText },
    { path: '/patient/chat', label: 'الدردشات', icon: MessageSquare },
    { path: '/patient/favorites', label: 'المفضلة', icon: Star },
    { path: '/patient/settings', label: 'الإعدادات', icon: Settings },
    { path: '/patient/help', label: 'المساعدة', icon: HelpCircle },
  ]

  const SidebarContent = () => (
    <aside className="h-full w-full bg-white shadow-xl border-l border-gray-100 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">شفائك</h2>
          </div>
        </div>

        {/* Overview Button - Prominent */}
        <Link
          to="/patient"
          onClick={() => setIsMobileMenuOpen(false)}
          className={`w-full flex items-center justify-center gap-3 p-4 rounded-xl transition-all duration-200 font-bold ${location.pathname === '/patient'
            ? 'bg-gradient-to-l from-primary-600 to-primary-500 text-white shadow-lg'
            : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
            }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>نظرة عامة</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 font-medium ${isActive
                ? 'bg-gradient-to-l from-primary-600 to-primary-500 text-white shadow-md'
                : 'text-gray-700 hover:bg-gray-50 hover:text-primary-700'
                }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Online Status Indicator */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 justify-center">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>النظام يعمل بكفاءة</span>
        </div>

        {/* User Section */}
        <div className="mb-3 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0) || 'P'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-600 font-medium transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-200"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <SidebarContent />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed right-0 top-0 h-full w-72">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="lg:mr-72 p-4 md:p-8 animate-fade-in">
        <Routes>
          <Route index element={<PatientOverview />} />
          <Route path="overview" element={<PatientOverview />} />
          <Route path="profile" element={<PatientProfile />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="wallet" element={<PatientWallet />} />
          <Route path="medical-record" element={<PatientMedicalRecord />} />
          <Route path="chat" element={<PatientChat />} />
          <Route path="favorites" element={<PatientFavorites />} />
          <Route path="settings" element={<PatientSettings />} />
          <Route path="help" element={<PatientHelp />} />
          {/* Keep old routes for compatibility */}
          <Route path="home" element={<PatientHome />} />
          <Route path="search" element={<PatientSearch />} />
          <Route path="consultations" element={<PatientConsultations />} />
          <Route path="payments" element={<PatientPayments />} />
        </Routes>
      </main>
    </div>
  )
}

export default PatientDashboard

