import { Calendar, Clock, MapPin, Video, Plus, CheckCircle, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const PatientAppointments = () => {
    const appointments = [
        {
            id: 1,
            doctor: 'د. أحمد محمود',
            specialty: 'طبيب باطنية',
            date: '2026/01/23',
            time: '10:00 صباحاً',
            type: 'video',
            status: 'upcoming',
            location: 'استشارة عبر الفيديو'
        },
        {
            id: 2,
            doctor: 'د. سارة علي',
            specialty: 'طبيبة أسنان',
            date: '2026/01/25',
            time: '02:30 مساءً',
            type: 'in-person',
            status: 'upcoming',
            location: 'عيادة الأسنان - الطابق الثالث'
        },
        {
            id: 3,
            doctor: 'د. محمد حسن',
            specialty: 'طبيب عيون',
            date: '2026/01/18',
            time: '11:00 صباحاً',
            type: 'in-person',
            status: 'completed',
            location: 'عيادة العيون - الطابق الثاني'
        },
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة المواعيد</h1>
                    <p className="text-gray-600">جميع مواعيدك الطبية في مكان واحد</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    حجز موعد جديد
                </button>
            </motion.div>

            {/* Appointments List */}
            <div className="space-y-4">
                {appointments.map((appointment, index) => (
                    <motion.div
                        key={appointment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-4 flex-1">
                                {/* Doctor Avatar */}
                                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                                    {appointment.doctor.charAt(3)}
                                </div>

                                {/* Appointment Details */}
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">{appointment.doctor}</h3>
                                            <p className="text-sm text-gray-600">{appointment.specialty}</p>
                                        </div>
                                        {appointment.status === 'upcoming' ? (
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-medium flex items-center gap-1">
                                                <CheckCircle className="w-4 h-4" />
                                                قادم
                                            </span>
                                        ) : (
                                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium">
                                                مكتمل
                                            </span>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Calendar className="w-5 h-5 text-primary-600" />
                                            <span className="text-sm">{appointment.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Clock className="w-5 h-5 text-primary-600" />
                                            <span className="text-sm">{appointment.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            {appointment.type === 'video' ? (
                                                <Video className="w-5 h-5 text-primary-600" />
                                            ) : (
                                                <MapPin className="w-5 h-5 text-primary-600" />
                                            )}
                                            <span className="text-sm">{appointment.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            {appointment.status === 'upcoming' && (
                                <div className="flex gap-2">
                                    <button className="btn-secondary text-sm px-4 py-2">تعديل</button>
                                    <button className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl transition-colors duration-200">
                                        <XCircle className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default PatientAppointments
