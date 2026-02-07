import { User, Mail, Phone, MapPin, Calendar, Droplet, Pill, FileText, Save, Edit2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../store/authStore'

const PatientProfile = () => {
    const { user } = useAuthStore()

    const profileData = {
        firstName: 'Test',
        lastName: 'User',
        gender: 'ذكر',
        birthDate: '1995-04-01',
        phone: '01012345678',
        email: user?.email || 'testuser482@example.com',
        state: '',
        city: '',
        address: '',
        socialSecurity: '',
        bloodType: '',
        bloodTypeDonor: '',
        currentMedications: 'مثال : Aspirin 100mg',
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">الملف الشخصي الطبي</h1>
                    <p className="text-gray-600 mt-1">حافظ على تحديث معلوماتك الشخصية والطبية لمساعدة الأطباء على تقديم أفضل رعاية لك.</p>
                </div>
            </motion.div>

            {/* Profile Avatar and Save Button */}
            <div className="flex flex-col md:flex-row gap-6">
                {/* Left Side - Forms */}
                <div className="flex-1 space-y-6">
                    {/* Basic Information Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
                    >
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                            <User className="w-5 h-5 text-primary-600" />
                            <h2 className="text-lg font-bold text-gray-900">المعلومات الأساسية</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">الاسم الكامل</label>
                                <input
                                    type="text"
                                    defaultValue={profileData.firstName}
                                    className="input-field text-right"
                                    placeholder="الاسم"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">اللقب</label>
                                <input
                                    type="text"
                                    defaultValue={profileData.lastName}
                                    className="input-field text-right"
                                    placeholder="اللقب"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">تاريخ الميلاد</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        defaultValue={profileData.birthDate}
                                        className="input-field text-right"
                                    />
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">الجنس</label>
                                <select className="input-field text-right" defaultValue={profileData.gender}>
                                    <option value="ذكر">ذكر</option>
                                    <option value="أنثى">أنثى</option>
                                </select>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Information Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
                    >
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                            <Mail className="w-5 h-5 text-primary-600" />
                            <h2 className="text-lg font-bold text-gray-900">معلومات الاتصال والعنوان</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">رقم الهاتف</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        defaultValue={profileData.phone}
                                        className="input-field text-right"
                                        placeholder="01012345678"
                                    />
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">البريد الإلكتروني (لا يمكن تغييره)</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        defaultValue={profileData.email}
                                        className="input-field text-right bg-gray-50"
                                        disabled
                                    />
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">المحافظة</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        defaultValue={profileData.state}
                                        className="input-field text-right"
                                        placeholder="المحافظة"
                                    />
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">المدينة</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        defaultValue={profileData.city}
                                        className="input-field text-right"
                                        placeholder="المدينة"
                                    />
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">الضمان الاجتماعي (اختياري)</label>
                                <input
                                    type="text"
                                    defaultValue={profileData.socialSecurity}
                                    className="input-field text-right"
                                    placeholder="الضمان الاجتماعي (اختياري)"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Medical Information Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
                    >
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                            <Droplet className="w-5 h-5 text-primary-600" />
                            <h2 className="text-lg font-bold text-gray-900">معلومات طبية أساسية</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">فصيلة الدم</label>
                                <div className="relative">
                                    <select className="input-field text-right" defaultValue={profileData.bloodType}>
                                        <option value="">اختر فصيلة الدم</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                    <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">قمز فصيلة الدم</label>
                                <div className="relative">
                                    <select className="input-field text-right" defaultValue={profileData.bloodTypeDonor}>
                                        <option value="">قمز فصيلة الدم</option>
                                        <option value="positive">موجب (+)</option>
                                        <option value="negative">سالب (-)</option>
                                    </select>
                                    <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">الأدوية الحالية (كل دواء في سطر)</label>
                                <div className="relative">
                                    <textarea
                                        rows={4}
                                        defaultValue={profileData.currentMedications}
                                        className="input-field text-right resize-none"
                                        placeholder="مثال : Aspirin 100mg"
                                    />
                                    <Pill className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Medical Records Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
                    >
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                            <FileText className="w-5 h-5 text-primary-600" />
                            <h2 className="text-lg font-bold text-gray-900">السجل الطبي (كل حالة في سطر)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">العمليات الجراحية السابقة (كل حالة في سطر)</p>
                                <textarea
                                    rows={3}
                                    className="w-full p-3 border border-gray-200 rounded-lg text-right text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    placeholder="مثال : عملية زائدة، في القاهرة، 2018"
                                />
                            </div>
                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">الاستشارات (كل حالة في سطر)</p>
                                <textarea
                                    rows={3}
                                    className="w-full p-3 border border-gray-200 rounded-lg text-right text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    placeholder="مثال : استشارة من دكتور"
                                />
                            </div>
                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">الفحوص المرجعية (كل دواء في سطر)</p>
                                <textarea
                                    rows={3}
                                    className="w-full p-3 border border-gray-200 rounded-lg text-right text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    placeholder="مثال : فحص بكتيريا، M 2018"
                                />
                            </div>
                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">التشخيص الموثقة في مراكز (كل حالة في سطر)</p>
                                <textarea
                                    rows={3}
                                    className="w-full p-3 border border-gray-200 rounded-lg text-right text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    placeholder="مثال : تشخيص في مركز"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Medical Files Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
                    >
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                            <FileText className="w-5 h-5 text-primary-600" />
                            <h2 className="text-lg font-bold text-gray-900">السجلات والملفات الطبية</h2>
                        </div>

                        <div className="text-center py-8">
                            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">إضافة ملفات طبية جديدة</p>
                            <button className="btn-secondary">
                                <FileText className="w-5 h-5 inline ml-2" />
                                رفع ملف
                            </button>
                            <p className="text-xs text-gray-400 mt-2">10/10 MB</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side - Avatar and Actions */}
                <div className="md:w-80 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 sticky top-4"
                    >
                        {/* Avatar */}
                        <div className="text-center mb-6">
                            <div className="relative inline-block">
                                <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-5xl font-bold mx-auto mb-3">
                                    TU
                                </div>
                                <button className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
                                    <Edit2 className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">Test User</h3>
                            <p className="text-sm text-gray-500">{profileData.email}</p>
                        </div>

                        {/* Save Button */}
                        <button className="w-full btn-primary flex items-center justify-center gap-2">
                            <Save className="w-5 h-5" />
                            حفظ التغييرات
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default PatientProfile
