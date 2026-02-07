import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Stethoscope,
    User,
    Mail,
    Lock,
    Phone,
    MapPin,
    Award,
    FileText,
    Upload,
    ChevronRight,
    ChevronLeft,
    Briefcase,
    ShieldCheck,
    CheckCircle2,
    Camera,
    X,
    Calendar
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../store/authStore'
import { fadeInLeft, fadeInRight } from '../../utils/animations'

const steps = [
    { id: 1, title: 'الشخصية', icon: User },
    { id: 2, title: 'المهنية', icon: Briefcase },
    { id: 3, title: 'المستندات', icon: FileText },
]

const specialties = [
    'طب عام',
    'طب الأطفال',
    'طب الأسنان',
    'طب وجراحة العيون',
    'طب النساء والتوليد',
    'طب الأمراض الجلدية',
    'طب القلب والأوعية الدموية',
    'طب العظام',
    'طب الأعصاب',
    'الطب النفسي',
]

const DoctorRegistration = () => {
    const [currentStep, setCurrentStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { register } = useAuthStore()

    const [formData, setFormData] = useState({
        // Step 1: Personal
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        gender: '',
        birthDate: '',
        password: '',
        confirmPassword: '',

        // Step 2: Professional
        specialty: '',
        workplace: '',
        experience: '',
        bio: '',

        // Step 3: Documents (Mock)
        profilePic: null,
        bachelorDegree: null,
        specialtyDegree: null,
        medicalLicense: null,
    })

    const nextStep = () => {
        if (currentStep < 3) setCurrentStep(currentStep + 1)
    }

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (currentStep < 3) {
            nextStep()
            return
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error('كلمات المرور غير متطابقة')
            return
        }

        const egyptianPhoneRegex = /^01[0125][0-9]{8}$/
        if (!egyptianPhoneRegex.test(formData.phone)) {
            toast.error('يرجى إدخال رقم هاتف مصري صحيح')
            return
        }

        setLoading(true)
        try {
            await register({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
                role: 'doctor',
                phone: formData.phone,
                gender: formData.gender,
                birthDate: formData.birthDate,
            })
            toast.success('تم تسجيلك كطبيب بنجاح')
            navigate('/doctor')
        } catch (error) {
            toast.error('فشل التسجيل')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col pt-8 pb-12 px-4 relative" dir="rtl">
            {/* Exit Button */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-6 left-6 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all text-gray-400 hover:text-red-500 z-50 group"
                title="خروج"
            >
                <X className="w-6 h-6 transform group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Header Info */}
            <div className="text-center mb-12">
                <h1 className="text-3xl font-extrabold text-[#1a365d] mb-4">انضم إلى نخبة الأطباء</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    سجل الآن وابداً في تقديم استشاراتك الطبية عبر منصتنا الرقمية المتطورة
                </p>
            </div>

            <div className="max-w-6xl w-full mx-auto grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Sidebar - Benefits */}
                <motion.div
                    variants={fadeInRight}
                    initial="initial"
                    animate="animate"
                    className="lg:col-span-4 bg-gradient-to-br from-primary-600 to-primary-800 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden hidden lg:block"
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                            <Stethoscope className="w-8 h-8 text-white" />
                        </div>

                        <h2 className="text-3xl font-bold mb-10">لماذا تنضم إلينا؟</h2>

                        <div className="space-y-8">
                            <div className="flex gap-5">
                                <div className="w-12 h-12 bg-white/15 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/20">
                                    <Briefcase className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">إدارة متكاملة</h3>
                                    <p className="text-primary-100 text-sm leading-relaxed">
                                        نظام متكامل لإدارة المواعيد، الملفات الطبية، والمدفوعات في مكان واحد.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-5">
                                <div className="w-12 h-12 bg-white/15 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/20">
                                    <Award className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">مرونة كاملة</h3>
                                    <p className="text-primary-100 text-sm leading-relaxed">
                                        حدد أوقات عملك وسعر الكشف بما يناسبك.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-5">
                                <div className="w-12 h-12 bg-white/15 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/20">
                                    <ShieldCheck className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">أمان وخصوصية</h3>
                                    <p className="text-primary-100 text-sm leading-relaxed">
                                        بياناتك وبيانات مرضاك محمية بأعلى المعايير.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between text-sm">
                            <span className="text-primary-200">هل تواجه مشكلة؟</span>
                            <Link to="/contact" className="font-bold hover:underline">تواصل معنا</Link>
                        </div>
                    </div>
                </motion.div>

                {/* Right - Form Container */}
                <div className="lg:col-span-8 w-full">
                    {/* Step Progress */}
                    <div className="mb-10 flex justify-between items-center max-w-lg mx-auto relative px-4 text-center">
                        {/* Horizontal Line Background */}
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0 mx-8"></div>

                        {steps.map((step) => {
                            const Icon = step.icon
                            const isActive = currentStep >= step.id
                            return (
                                <div key={step.id} className="relative z-10 flex flex-col items-center">
                                    <div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-4 ${isActive
                                            ? 'bg-primary-600 border-primary-100 text-white shadow-lg'
                                            : 'bg-white border-gray-100 text-gray-400'
                                            }`}
                                    >
                                        {isActive && currentStep > step.id ? (
                                            <CheckCircle2 className="w-6 h-6" />
                                        ) : (
                                            <Icon className="w-5 h-5" />
                                        )}
                                    </div>
                                    <span className={`mt-2 text-xs font-bold ${isActive ? 'text-primary-700' : 'text-gray-400'}`}>
                                        {step.title}
                                    </span>
                                </div>
                            )
                        })}
                    </div>

                    {/* Form Card */}
                    <motion.div
                        variants={fadeInLeft}
                        initial="initial"
                        animate="animate"
                        className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 border border-gray-100"
                    >
                        <form onSubmit={handleSubmit}>
                            <AnimatePresence mode="wait">
                                {currentStep === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                                                <User className="w-6 h-6 text-primary-600" />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800">المعلومات الشخصية</h3>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">الاسم</label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        required
                                                        dir="rtl"
                                                        placeholder="Pola Rafat Amir"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500"
                                                        value={formData.firstName}
                                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">اللقب</label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="amir"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500"
                                                        value={formData.lastName}
                                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 block pr-2">البريد الإلكتروني</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="email"
                                                    required
                                                    placeholder="bolarafat497@gmail.com"
                                                    className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 text-left"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 block pr-2">رقم الهاتف</label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="tel"
                                                    required
                                                    placeholder="01012345678"
                                                    className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 text-left"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">الجنس</label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <select
                                                        required
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 appearance-none"
                                                        value={formData.gender}
                                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                                    >
                                                        <option value="">اختر الجنس</option>
                                                        <option value="male">ذكر</option>
                                                        <option value="female">أنثى</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">تاريخ الميلاد</label>
                                                <div className="relative">
                                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="date"
                                                        required
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 text-left"
                                                        value={formData.birthDate}
                                                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6 pt-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">كلمة المرور</label>
                                                <div className="relative">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="password"
                                                        required
                                                        placeholder="••••••••"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 text-left"
                                                        value={formData.password}
                                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">تأكيد كلمة المرور</label>
                                                <div className="relative">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="password"
                                                        required
                                                        placeholder="••••••••"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 text-left"
                                                        value={formData.confirmPassword}
                                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {currentStep === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                                                <Briefcase className="w-6 h-6 text-primary-600" />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800">المعلومات المهنية</h3>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 block pr-2">التخصص الطبي</label>
                                            <select
                                                required
                                                className="input-field bg-gray-50 border-transparent focus:bg-white focus:border-primary-500"
                                                value={formData.specialty}
                                                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                                            >
                                                <option value="">اختر تخصصك</option>
                                                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">سنوات الخبرة</label>
                                                <div className="relative">
                                                    <Award className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="number"
                                                        required
                                                        placeholder="5"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500"
                                                        value={formData.experience}
                                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">مكان العمل الحالي</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="اسم المستشفى أو العيادة"
                                                        className="input-field pl-12 pr-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary-500"
                                                        value={formData.workplace}
                                                        onChange={(e) => setFormData({ ...formData, workplace: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 block pr-2">نبذة تعريفية (Bio)</label>
                                            <textarea
                                                rows={5}
                                                required
                                                placeholder="تحدث بإيجاز عن خبراتك ومهاراتك الطبية..."
                                                className="input-field bg-gray-50 border-transparent focus:bg-white focus:border-primary-500 resize-none"
                                                value={formData.bio}
                                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {currentStep === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-8"
                                    >
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                                                <FileText className="w-6 h-6 text-primary-600" />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800">المستندات المطلوبة</h3>
                                        </div>

                                        {/* Profile Picture Upload */}
                                        <div className="bg-primary-50/50 rounded-2xl p-8 flex flex-col items-center text-center border-2 border-dashed border-primary-200">
                                            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 relative group">
                                                <Camera className="w-10 h-10 text-primary-400 group-hover:text-primary-600 transition-colors" />
                                                <div className="absolute inset-0 bg-primary-600/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                <img
                                                    src="https://randomuser.me/api/portraits/men/32.jpg"
                                                    alt="Doctor Preview"
                                                    className="w-full h-full rounded-full object-cover hidden"
                                                />
                                            </div>
                                            <h4 className="font-bold text-gray-800 mb-1">الصورة الشخصية</h4>
                                            <p className="text-sm text-gray-500 mb-4">ستظهر هذه الصورة في ملفك الشخصي للمرضى</p>
                                            <button type="button" className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
                                                <Upload className="w-4 h-4" />
                                                <span>تغيير الصورة</span>
                                            </button>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">شهادة البكالوريا</label>
                                                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-primary-300 transition-colors cursor-pointer group">
                                                    <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2 group-hover:text-primary-400 transition-colors" />
                                                    <p className="text-primary-600 font-bold text-sm mb-1">اضغط للرفع أو اسحب الملف</p>
                                                    <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 2MB)</p>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 block pr-2">شهادة التخصص</label>
                                                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-primary-300 transition-colors cursor-pointer group">
                                                    <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2 group-hover:text-primary-400 transition-colors" />
                                                    <p className="text-primary-600 font-bold text-sm mb-1">اضغط للرفع أو اسحب الملف</p>
                                                    <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 2MB)</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-center">
                                            <label className="text-sm font-bold text-gray-700 block pr-2">رخصة مزاولة المهنة</label>
                                            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center hover:border-primary-300 transition-colors cursor-pointer group">
                                                <Upload className="w-10 h-10 text-gray-300 mx-auto mb-3 group-hover:text-primary-400 transition-colors" />
                                                <p className="text-primary-600 font-bold text-base mb-2">اضغط للرفع أو اسحب الملف</p>
                                                <p className="text-sm text-gray-400">PDF, JPG, PNG (Max 5MB)</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Navigation Buttons */}
                            <div className="mt-12 flex gap-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 btn-primary py-4 flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <span>{currentStep === 3 ? 'إرسال الطلب' : 'الخطوة التالية'}</span>
                                            <ChevronRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                {currentStep > 1 && (
                                    <button
                                        type="button"
                                        onClick={prevStep}
                                        className="px-8 btn-secondary border-2 border-gray-100 flex items-center justify-center gap-2"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                        <span>السابق</span>
                                    </button>
                                )}


                            </div>
                        </form>
                    </motion.div>

                    <p className="mt-8 text-center text-gray-500 text-sm">
                        بالنقر على "إرسال"، فإنك توافق على <Link to="/terms" className="text-primary-600 hover:underline">الشروط والأحكام</Link> و <Link to="/privacy" className="text-primary-600 hover:underline">سياسة الخصوصية</Link> الخاصة بنا.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default DoctorRegistration
