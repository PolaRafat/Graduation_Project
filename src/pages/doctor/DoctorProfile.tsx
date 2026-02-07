import { User, Mail, Phone, MapPin, Calendar, Award, Edit } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../store/authStore'

const DoctorProfile = () => {
    const { user } = useAuthStore()

    const profileData = {
        name: user?.name || 'الطبيب',
        email: user?.email || 'doctor@example.com',
        phone: '+966 50 987 6543',
        specialty: 'طبيب باطنية',
        experience: '15 سنة',
        license: 'رخصة طبية #123456',
        address: 'الرياض، المملكة العربية السعودية',
    }

    const profileSections = [
        { label: 'الاسم الكامل', value: profileData.name, icon: User },
        { label: 'البريد الإلكتروني', value: profileData.email, icon: Mail },
        { label: 'رقم الهاتف', value: profileData.phone, icon: Phone },
        { label: 'التخصص', value: profileData.specialty, icon: Award },
        { label: 'سنوات الخبرة', value: profileData.experience, icon: Calendar },
        { label: 'العنوان', value: profileData.address, icon: MapPin },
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
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">الملف الشخصي</h1>
                    <p className="text-gray-600">إدارة معلوماتك المهنية</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Edit className="w-5 h-5" />
                    تعديل الملف
                </button>
            </motion.div>

            {/* Profile Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden"
            >
                {/* Profile Header */}
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary-600 text-4xl font-bold shadow-lg">
                            {user?.name?.charAt(0) || 'D'}
                        </div>
                        <div className="text-white">
                            <h2 className="text-2xl font-bold mb-1">{profileData.name}</h2>
                            <p className="text-primary-100 mb-2">{profileData.specialty}</p>
                            <div className="flex items-center gap-4">
                                <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                                    {profileData.license}
                                </span>
                                <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                                    خبرة {profileData.experience}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profile Details */}
                <div className="p-8 space-y-4">
                    {profileSections.map((section, index) => {
                        const Icon = section.icon
                        return (
                            <div
                                key={index}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-200"
                            >
                                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-6 h-6 text-primary-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm text-gray-500 mb-1">{section.label}</p>
                                    <p className="font-semibold text-gray-900">{section.value}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </motion.div>
        </div>
    )
}

export default DoctorProfile
