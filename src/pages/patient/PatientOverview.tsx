import { Calendar, FileText, MessageSquare, Clock, TrendingUp, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

const PatientOverview = () => {
    const stats = [
        { label: 'المواعيد القادمة', value: '3', icon: Calendar, color: 'from-blue-500 to-blue-600' },
        { label: 'الاستشارات', value: '12', icon: MessageSquare, color: 'from-green-500 to-green-600' },
        { label: 'السجلات الطبية', value: '8', icon: FileText, color: 'from-purple-500 to-purple-600' },
        { label: 'الزيارات هذا الشهر', value: '5', icon: Activity, color: 'from-orange-500 to-orange-600' },
    ]

    const recentActivities = [
        { title: 'موعد مع د. أحمد محمود', time: 'غداً الساعة 10:00 صباحاً', type: 'appointment' },
        { title: 'تم إضافة نتيجة تحليل جديدة', time: 'منذ ساعتين', type: 'record' },
        { title: 'رسالة جديدة من د. سارة علي', time: 'منذ 5 ساعات', type: 'message' },
    ]

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white shadow-xl"
            >
                <h1 className="text-3xl font-bold mb-2">مرحباً بك 👋</h1>
                <p className="text-primary-100">نتمنى لك يوماً صحياً سعيداً</p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <TrendingUp className="w-5 h-5 text-green-500" />
                            </div>
                            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                            <p className="text-sm text-gray-600">{stat.label}</p>
                        </motion.div>
                    )
                })}
            </div>

            {/* Recent Activity */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100"
            >
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">النشاطات الأخيرة</h2>
                </div>
                <div className="divide-y divide-gray-100">
                    {recentActivities.map((activity, index) => (
                        <div key={index} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-5 h-5 text-primary-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900 mb-1">{activity.title}</p>
                                    <p className="text-sm text-gray-500">{activity.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}

export default PatientOverview
