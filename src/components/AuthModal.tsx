import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore, UserRole } from '../store/authStore'
import { Stethoscope, User, Mail, Lock, ArrowRight, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

interface AuthModalProps {
    isOpen: boolean
    onClose: () => void
    initialMode?: 'login' | 'register'
}

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) => {
    const [mode, setMode] = useState<'login' | 'register'>(initialMode)
    const [loginData, setLoginData] = useState({ email: '', password: '' })
    const [registerData, setRegisterData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        gender: '',
        birthDate: '',
        role: 'patient' as UserRole,
        agreeTerms: false
    })
    const [loading, setLoading] = useState(false)
    const { login, register } = useAuthStore()
    const navigate = useNavigate()

    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            await login(loginData.email, loginData.password)
            toast.success('تم تسجيل الدخول بنجاح')
            const user = useAuthStore.getState().user
            navigate(`/${user?.role}`)
            onClose()
        } catch (error) {
            toast.error('فشل تسجيل الدخول')
        } finally {
            setLoading(false)
        }
    }

    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (registerData.password !== registerData.confirmPassword) {
            toast.error('كلمات المرور غير متطابقة')
            return
        }

        if (registerData.password.length < 6) {
            toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
            return
        }

        const egyptianPhoneRegex = /^01[0125][0-9]{8}$/
        if (!egyptianPhoneRegex.test(registerData.phone)) {
            toast.error('يرجى إدخال رقم هاتف مصري صحيح')
            return
        }

        if (!registerData.agreeTerms) {
            toast.error('يجب الموافقة على الشروط والأحكام')
            return
        }

        setLoading(true)

        try {
            await register({
                firstName: registerData.firstName,
                lastName: registerData.lastName,
                email: registerData.email,
                password: registerData.password,
                role: 'patient',
                phone: registerData.phone,
                gender: registerData.gender,
                birthDate: registerData.birthDate
            })
            toast.success('تم إنشاء الحساب بنجاح')
            navigate('/patient')
            onClose()
        } catch (error) {
            toast.error('فشل إنشاء الحساب')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ type: 'spring', duration: 0.3 }}
                            className="relative w-full max-w-lg my-8"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-white rounded-3xl shadow-2xl p-8 relative">
                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute left-4 top-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-600" />
                                </button>

                                {/* Logo and Header */}
                                <div className="text-center mb-6">
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                                        <Stethoscope className="w-8 h-8 text-white" />
                                    </div>
                                    <h2 className="text-3xl font-bold gradient-text mb-2">
                                        {mode === 'login' ? 'تم تسجيل الدخول' : 'إنشاء حساب جديد'}
                                    </h2>
                                    <p className="text-gray-600 text-sm">
                                        {mode === 'login' ? 'مرحباً بعودتك إلى المنصة الطبية الرقمية' : 'انضم إلى المنصة الطبية الرقمية'}
                                    </p>
                                </div>

                                {/* Forms */}
                                {mode === 'login' ? (
                                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                البريد الإلكتروني
                                            </label>
                                            <div className="relative">
                                                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="email"
                                                    value={loginData.email}
                                                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                                    className="input-field pr-10"
                                                    required
                                                    placeholder="example@email.com"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                كلمة المرور
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="password"
                                                    value={loginData.password}
                                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                                    className="input-field pr-10"
                                                    required
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    <span>جاري تسجيل الدخول...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>تسجيل الدخول</span>
                                                    <ArrowRight className="w-5 h-5" />
                                                </>
                                            )}
                                        </button>

                                        <div className="pt-4 border-t border-gray-200">
                                            <p className="text-center text-gray-600 text-sm">
                                                ليس لديك حساب؟{' '}
                                                <button
                                                    type="button"
                                                    onClick={() => setMode('register')}
                                                    className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                                                >
                                                    إنشاء حساب جديد
                                                </button>
                                            </p>
                                        </div>
                                    </form>
                                ) : (
                                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    الاسم الأول
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        value={registerData.firstName}
                                                        onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                                                        className="input-field pr-10"
                                                        required
                                                        placeholder="الاسم"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    اللقب
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        value={registerData.lastName}
                                                        onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                                                        className="input-field pr-10"
                                                        required
                                                        placeholder="اللقب"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                البريد الإلكتروني
                                            </label>
                                            <div className="relative">
                                                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="email"
                                                    value={registerData.email}
                                                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                                                    className="input-field pr-10"
                                                    required
                                                    placeholder="example@email.com"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                رقم الهاتف
                                            </label>
                                            <div className="relative">
                                                {/* Requires Phone import or use existing icons */}
                                                <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="tel"
                                                    value={registerData.phone}
                                                    onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                                                    className="input-field pr-10"
                                                    required
                                                    placeholder="01012345678"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    تاريخ الميلاد
                                                </label>
                                                <input
                                                    type="date"
                                                    value={registerData.birthDate}
                                                    onChange={(e) => setRegisterData({ ...registerData, birthDate: e.target.value })}
                                                    className="input-field"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    الجنس
                                                </label>
                                                <select
                                                    value={registerData.gender}
                                                    onChange={(e) => setRegisterData({ ...registerData, gender: e.target.value })}
                                                    className="input-field"
                                                    required
                                                >
                                                    <option value="">اختر</option>
                                                    <option value="male">ذكر</option>
                                                    <option value="female">أنثى</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="text-center py-2">
                                            <Link
                                                to="/new-doctor"
                                                onClick={onClose}
                                                className="text-primary-600 hover:text-primary-700 font-bold text-sm flex items-center justify-center gap-2 bg-primary-50 py-3 rounded-xl border border-primary-100 transition-all hover:scale-[1.02]"
                                            >
                                                <Stethoscope className="w-4 h-4" />
                                                <span>هل أنت طبيب؟ سجل هنا</span>
                                            </Link>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    كلمة المرور
                                                </label>
                                                <div className="relative">
                                                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="password"
                                                        value={registerData.password}
                                                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                                                        className="input-field pr-10"
                                                        required
                                                        placeholder="••••••••"
                                                        minLength={6}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    تأكيد كلمة المرور
                                                </label>
                                                <div className="relative">
                                                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type="password"
                                                        value={registerData.confirmPassword}
                                                        onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                                                        className="input-field pr-10"
                                                        required
                                                        placeholder="••••••••"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                id="terms"
                                                checked={registerData.agreeTerms}
                                                onChange={(e) => setRegisterData({ ...registerData, agreeTerms: e.target.checked })}
                                                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                            />
                                            <label htmlFor="terms" className="text-sm text-gray-600">
                                                أوافق على الشروط والأحكام
                                            </label>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    <span>جاري إنشاء الحساب...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>إنشاء الحساب</span>
                                                    <ArrowRight className="w-5 h-5" />
                                                </>
                                            )}
                                        </button>

                                        <div className="pt-4 border-t border-gray-200">
                                            <p className="text-center text-gray-600 text-sm">
                                                لديك حساب بالفعل؟{' '}
                                                <button
                                                    type="button"
                                                    onClick={() => setMode('login')}
                                                    className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                                                >
                                                    تسجيل الدخول
                                                </button>
                                            </p>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    )
}

export default AuthModal
