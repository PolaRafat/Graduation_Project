import { Users, Calendar, Video, TrendingUp, DollarSign } from 'lucide-react'
import { motion } from 'framer-motion'

const DoctorOverview = () => {
    const stats = [
        { label: 'مرضى اليوم', value: '8', icon: Users, color: 'from-blue-500 to-blue-600' },
        { label: 'المواعيد القادمة', value: '15', icon: Calendar, color: 'from-green-500 to-green-600' },
        { label: 'الاستشارات المكتملة', value: '124', icon: Video, color: 'from-purple-500 to-purple-600' },
        { label: 'الإيرادات الشهرية', value: '25,450', icon: DollarSign, color: 'from-orange-500 to-orange-600' },
    ]

    const todayAppointments = [
        { patient: 'أحمد محمد', time: '09:00 صباحاً', type: 'فحص دوري' },
        { patient: 'فاطمة علي', time: '10:30 صباحاً', type: 'استشارة' },
        { patient: 'خالد حسن', time: '02:00 مساءً', type: 'متابعة' },
    ]

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white shadow-xl"
            >
                <h1 className="text-3xl font-bold mb-2">مرحباً دكتور 👨‍⚕️</h1>
                <p className="text-primary-100">لديك {todayAppointments.length} مواعيد اليوم</p>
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

            {/* Today's Appointments */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100"
            >
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">مواعيد اليوم</h2>
                </div>
                <div className="divide-y divide-gray-100">
                    {todayAppointments.map((appointment, index) => (
                        <div key={index} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">
                                        {appointment.patient.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{appointment.patient}</p>
                                        <p className="text-sm text-gray-500">{appointment.type}</p>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-primary-600">{appointment.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}

export default DoctorOverview
