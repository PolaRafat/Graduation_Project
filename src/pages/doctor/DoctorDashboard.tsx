import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import {
  LayoutDashboard, User, Calendar, Users, Settings,
  LogOut, Heart, Menu, X, Video, Wallet, HelpCircle,
  FileText, Bell
} from 'lucide-react'
import { useState } from 'react'

import DoctorHome from './DoctorHome'
import DoctorProfile from './DoctorProfile'
import DoctorPatients from './DoctorPatients'
import DoctorSchedule from './DoctorSchedule'
import DoctorConsultations from './DoctorConsultations'
import VideoConsultation from './VideoConsultation'
import DoctorFinance from './DoctorFinance'
import DoctorSettings from './DoctorSettings'
import DoctorHelp from './DoctorHelp'

const DoctorDashboard = () => {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const menuItems = [
    { path: '/doctor/profile', label: 'الملف الشخصي', icon: User },
    { path: '/doctor/patients', label: 'مرضاي', icon: Users },
    { path: '/doctor/schedule', label: 'جدول المواعيد', icon: Calendar },
    { path: '/doctor/consultations', label: 'الاستشارات', icon: Video },
    { path: '/doctor/finance', label: 'المحفظة والأرباح', icon: Wallet },
    { path: '/doctor/settings', label: 'الإعدادات', icon: Settings },
    { path: '/doctor/help', label: 'المساعدة', icon: HelpCircle },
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
            <h2 className="text-xl font-bold text-gray-900">بوابة الأطباء</h2>
            <p className="text-xs text-primary-600 font-medium">شفائك</p>
          </div>
        </div>

        {/* Overview Button - Prominent */}
        <Link
          to="/doctor"
          onClick={() => setIsMobileMenuOpen(false)}
          className={`w-full flex items-center justify-center gap-3 p-4 rounded-xl transition-all duration-200 font-bold ${location.pathname === '/doctor' || location.pathname === '/doctor/overview'
            ? 'bg-gradient-to-l from-primary-600 to-primary-500 text-white shadow-lg'
            : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
            }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>لوحة التحكم</span>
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

      {/* User Section */}
      <div className="p-4 border-t border-gray-100">
        <div className="mb-3 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                {user?.firstName?.charAt(0) || 'D'}
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">د. {user?.firstName} {user?.lastName}</p>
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
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-gray-900">شفائك</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 text-gray-600" /> : <Menu className="w-6 h-6 text-gray-600" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <SidebarContent />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed right-0 top-0 h-full w-72 z-30">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="lg:mr-72 p-4 md:p-8 pt-20 lg:pt-8 animate-fade-in min-h-screen">
        <Routes>
          <Route index element={<DoctorHome />} />
          <Route path="overview" element={<DoctorHome />} />
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="schedule" element={<DoctorSchedule />} />
          <Route path="consultations" element={<DoctorConsultations />} />
          <Route path="consultation/:id" element={<VideoConsultation />} />
          <Route path="finance" element={<DoctorFinance />} />
          <Route path="settings" element={<DoctorSettings />} />
          <Route path="help" element={<DoctorHelp />} />
        </Routes>
      </main>
    </div>
  )
}

export default DoctorDashboard

