import { useAuthStore } from '../../store/authStore'
import {
  Users, Calendar, Activity, Star, TrendingUp, Clock,
  CheckCircle2, AlertCircle, ChevronLeft, MapPin, Phone
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import Avatar from '../../components/Avatar'

const DoctorHome = () => {
  const { user } = useAuthStore()

  const stats = [
    {
      title: 'إجمالي المرضى',
      value: '1,234',
      icon: Users,
      trend: '+12%',
      color: 'from-blue-500 to-blue-600',
      bg: 'from-blue-50 to-blue-100',
      textColor: 'text-blue-600'
    },
    {
      title: 'مواعيد اليوم',
      value: '8',
      icon: Calendar,
      trend: '+4',
      color: 'from-purple-500 to-purple-600',
      bg: 'from-purple-50 to-purple-100',
      textColor: 'text-purple-600'
    },
    {
      title: 'الاستشارات',
      value: '28',
      icon: Activity,
      trend: '+5%',
      color: 'from-green-500 to-green-600',
      bg: 'from-green-50 to-green-100',
      textColor: 'text-green-600'
    },
    {
      title: 'التقييم',
      value: '4.9',
      icon: Star,
      trend: '+0.2',
      color: 'from-yellow-500 to-yellow-600',
      bg: 'from-yellow-50 to-yellow-100',
      textColor: 'text-yellow-600'
    },
  ]

  const appointments = [
    {
      id: 1,
      patient: 'أحمد محمد',
      time: '09:00 ص',
      type: 'كشف جديد',
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      status: 'upcoming'
    },
    {
      id: 2,
      patient: 'سارة علي',
      time: '10:30 ص',
      type: 'استشارة متابعة',
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      status: 'completed'
    },
    {
      id: 3,
      patient: 'محمود حسن',
      time: '12:00 م',
      type: 'تحليل نتائج',
      image: 'https://randomuser.me/api/portraits/men/3.jpg',
      status: 'upcoming'
    },
  ]

  const chartData = [
    { name: 'السبت', patients: 20 },
    { name: 'الأحد', patients: 35 },
    { name: 'الاثنين', patients: 25 },
    { name: 'الثلاثاء', patients: 40 },
    { name: 'الأربعاء', patients: 30 },
    { name: 'الخميس', patients: 45 },
    { name: 'الجمعة', patients: 15 },
  ]

  return (
    <div className="space-y-8 pb-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">مرحباً د. {user?.firstName} 👋</h1>
          <p className="text-gray-600">إليك ملخص نشاطك اليومي وجدول مواعيدك</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary-600" />
            1 فبراير 2026
          </span>
          <button className="btn-primary py-2 px-4 shadow-lg shadow-primary-500/30">
            + موعد جديد
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group`}>
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.bg} rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform duration-500`}></div>

              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <div className="flex items-center gap-1 text-xs font-semibold">
                    <span className="text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {stat.trend}
                    </span>
                    <span className="text-gray-400">مقارنة بالأمس</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg shadow-${stat.textColor}/30`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">إحصائيات زيارات المرضى</h2>
              <p className="text-sm text-gray-500">متابعة أعداد المرضى خلال الأسبوع</p>
            </div>
            <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1 text-sm outline-none focus:border-primary-500">
              <option>هذا الأسبوع</option>
              <option>الشهر الماضي</option>
            </select>
          </div>

          <div className="h-[300px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dx={-10}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="#2563eb"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorPatients)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Schedule - Timeline Style */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">مواعيد اليوم</h2>
            <Link to="/doctor/schedule" className="text-sm text-primary-600 font-semibold hover:underline">عرض الكل</Link>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-y-0 before:right-6 before:w-0.5 before:bg-gray-100">
            {appointments.map((apt, idx) => (
              <div key={apt.id} className="relative flex items-start gap-4">
                {/* Timeline Dot */}
                <div className={`absolute right-6 translate-x-1/2 w-3 h-3 rounded-full border-2 border-white ${apt.status === 'completed' ? 'bg-gray-300' : 'bg-primary-500 ring-4 ring-primary-50'
                  }`}></div>

                <div className="pr-8 flex-1">
                  <div className={`p-4 rounded-xl border transition-all hover:bg-gray-50 cursor-pointer ${apt.status === 'upcoming'
                    ? 'bg-white border-gray-100 shadow-sm'
                    : 'bg-gray-50 border-transparent opacity-75'
                    }`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded-md ${apt.status === 'upcoming' ? 'bg-primary-50 text-primary-700' : 'bg-gray-200 text-gray-600'
                        }`}>
                        {apt.time}
                      </span>
                      {apt.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                    </div>

                    <div className="flex items-center gap-3">
                      <Avatar name={apt.patient} src={apt.image} size="sm" />
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{apt.patient}</h4>
                        <p className="text-xs text-gray-500">{apt.type}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <button className="w-full btn-secondary text-sm py-2">جدولة موعد جديد</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorHome

