import { useAuthStore } from '../../store/authStore'
import { Link } from 'react-router-dom'
import {
  Calendar, Activity, Pill, ChevronLeft, Bell,
  Wallet, Shield, Sparkles, Heart, Video, TrendingUp, Clock, CheckCircle2
} from 'lucide-react'

const PatientHome = () => {
  const { user } = useAuthStore()

  const quickStats = [
    {
      title: 'المواعيد القادمة',
      value: '3',
      icon: Calendar,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      change: '+1'
    },
    {
      title: 'الاستشارات السابقة',
      value: '12',
      icon: Video,
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      change: '+3'
    },
    {
      title: 'الأدوية النشطة',
      value: '5',
      icon: Pill,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      change: '0'
    },
    {
      title: 'رصيد المحفظة',
      value: '5,000 ج.م',
      icon: Wallet,
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
      change: '+500'
    },
    {
      title: 'الأطباء المفضلين',
      value: '4',
      icon: Heart,
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
      change: '+1'
    },
  ]

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'د. سارة علي',
      specialty: 'استشارة عامة',
      time: 'غداً 10:00 ص',
      status: 'confirmed',
      avatar: 'SA'
    },
    {
      id: 2,
      doctor: 'د. محمد أحمد',
      specialty: 'متابعة',
      time: 'بعد غد 2:00 م',
      status: 'confirmed',
      avatar: 'MA'
    },
    {
      id: 3,
      doctor: 'د. فاطمة خالد',
      specialty: 'فحص دوري',
      time: 'الأسبوع القادم',
      status: 'pending',
      avatar: 'FK'
    },
  ]

  const medicationReminders = [
    {
      id: 1,
      name: 'باراسيتامول',
      time: 'بعد 30 دقيقة',
      dosage: 'جرعة واحدة',
      status: 'upcoming',
      completed: false
    },
    {
      id: 2,
      name: 'فيتامين د',
      time: 'بعد ساعتين',
      dosage: 'جرعة واحدة',
      status: 'upcoming',
      completed: false
    },
    {
      id: 3,
      name: 'أوميغا 3',
      time: 'تم تناوله',
      dosage: 'جرعة واحدة',
      status: 'completed',
      completed: true
    },
  ]

  const healthProgress = [
    { label: 'الالتزام بالعلاج', value: 85, color: 'from-green-500 to-green-600' },
    { label: 'المواعيد', value: 92, color: 'from-blue-500 to-blue-600' },
    { label: 'الفحوصات', value: 78, color: 'from-purple-500 to-purple-600' },
    { label: 'الرصيد', value: 65, color: 'from-yellow-500 to-yellow-600' },
  ]

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">مرحباً بعودتك، {user?.name}</h1>
        <p className="text-gray-600">إليك ملخص حالتك الصحية</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-8">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`stat-card bg-gradient-to-br ${stat.bgGradient} border-0`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-medium mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  {stat.change !== '0' && (
                    <div className="flex items-center gap-1 text-sm">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-green-600 font-semibold">{stat.change}</span>
                      <span className="text-gray-500">هذا الشهر</span>
                    </div>
                  )}
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 card-gradient">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary-600" />
              المواعيد القادمة
            </h2>
            <span className="text-sm text-primary-600 bg-primary-50 px-3 py-1 rounded-full font-medium">
              {upcomingAppointments.length} مواعيد
            </span>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${appointment.status === 'confirmed'
                  ? 'bg-primary-50 border-primary-200'
                  : 'bg-yellow-50 border-yellow-200'
                  }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${appointment.status === 'confirmed'
                    ? 'bg-gradient-to-br from-primary-500 to-primary-600'
                    : 'bg-gradient-to-br from-yellow-500 to-yellow-600'
                    }`}>
                    {appointment.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{appointment.doctor}</p>
                    <p className="text-sm text-gray-600">{appointment.specialty}</p>
                  </div>
                </div>
                <div className="text-left flex items-center gap-3">
                  <div>
                    <p className="font-semibold text-gray-900 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {appointment.time}
                    </p>
                    {appointment.status === 'pending' && (
                      <span className="text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full mt-1 inline-block">
                        في الانتظار
                      </span>
                    )}
                  </div>
                  {appointment.status === 'confirmed' && (
                    <CheckCircle2 className="w-5 h-5 text-primary-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Progress */}
        <div className="card-gradient">
          <h2 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary-600" />
            تقدمك الصحي
          </h2>
          <div className="space-y-5">
            {healthProgress.map((progress, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{progress.label}</span>
                  <span className="text-sm font-bold text-gray-900">{progress.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`bg-gradient-to-r ${progress.color} h-3 rounded-full transition-all duration-1000`}
                    style={{ width: `${progress.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Medication Reminders */}
      <div className="card-gradient">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-600" />
            تذكير الأدوية
          </h2>
          <span className="text-sm text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full font-medium">
            {medicationReminders.filter(m => !m.completed).length} تذكيرات نشطة
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {medicationReminders.map((medication) => (
            <div
              key={medication.id}
              className={`p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${medication.completed
                ? 'bg-gray-50 border-gray-200 opacity-75'
                : medication.status === 'upcoming'
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-white border-gray-100'
                }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${medication.completed
                    ? 'bg-gray-200'
                    : 'bg-gradient-to-br from-yellow-500 to-yellow-600'
                    }`}>
                    <Pill className={`w-5 h-5 ${medication.completed ? 'text-gray-500' : 'text-white'}`} />
                  </div>
                  {medication.completed && (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </div>
              <p className={`font-semibold mb-1 ${medication.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                {medication.name}
              </p>
              <p className={`text-sm mb-2 ${medication.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                {medication.dosage}
              </p>
              <div className="flex items-center gap-2">
                <Clock className={`w-4 h-4 ${medication.completed ? 'text-gray-400' : 'text-yellow-600'}`} />
                <span className={`text-sm ${medication.completed ? 'text-gray-400' : 'text-gray-700 font-medium'}`}>
                  {medication.time}
                </span>
              </div>
              {!medication.completed && (
                <button className="w-full mt-3 btn-primary text-sm py-2">
                  تم التناول
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PatientHome

