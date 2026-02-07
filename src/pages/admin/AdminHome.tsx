import { Users, Video, DollarSign, TrendingUp, Clock, UserCheck } from 'lucide-react'

const AdminHome = () => {
  const stats = [
    { 
      title: 'إجمالي المستخدمين', 
      value: '12,543', 
      icon: Users, 
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      change: '+12%'
    },
    { 
      title: 'الاستشارات النشطة', 
      value: '342', 
      icon: Video, 
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      change: '+8%'
    },
    { 
      title: 'الإيرادات الشهرية', 
      value: '₪125,430', 
      icon: DollarSign, 
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
      change: '+23%'
    },
    { 
      title: 'معدل النمو', 
      value: '+15%', 
      icon: TrendingUp, 
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      change: '+5%'
    },
  ]

  const activities = [
    { type: 'مستخدم جديد', time: 'منذ ساعتين', icon: Users, color: 'bg-blue-100 text-blue-600' },
    { type: 'استشارة جديدة', time: 'منذ 3 ساعات', icon: Video, color: 'bg-green-100 text-green-600' },
    { type: 'طبيب جديد', time: 'منذ 5 ساعات', icon: UserCheck, color: 'bg-purple-100 text-purple-600' },
    { type: 'دفعة جديدة', time: 'منذ 6 ساعات', icon: DollarSign, color: 'bg-yellow-100 text-yellow-600' },
  ]

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">الصفحة الرئيسية</h1>
        <p className="text-gray-600">مرحباً بك في لوحة تحكم المسؤول</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`stat-card bg-gradient-to-br ${stat.bgGradient} border-0`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-medium mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 font-semibold">{stat.change}</span>
                    <span className="text-gray-500">من الشهر الماضي</span>
                  </div>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card-gradient">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">النشاط الأخير</h2>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {activities.map((activity, index) => {
              const Icon = activity.icon
              return (
                <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200">
                  <div className={`w-12 h-12 ${activity.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{activity.type}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card-gradient">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">إحصائيات سريعة</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700 font-medium">الأطباء النشطون</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">234</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700 font-medium">المرضى الجدد اليوم</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">45</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-gray-700 font-medium">متوسط وقت الاستجابة</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">2.5 د</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-yellow-600" />
                </div>
                <span className="text-gray-700 font-medium">الاستشارات المكتملة</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">1,234</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminHome

