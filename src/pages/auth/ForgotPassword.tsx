import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Stethoscope, Mail, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call
        setTimeout(() => {
            setSent(true)
            setLoading(false)
            toast.success('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني')
        }, 1500)
    }

    if (sent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100 py-12 px-4">
                <div className="max-w-md w-full text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                        <Mail className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4 text-gray-900">تم إرسال البريد الإلكتروني!</h1>
                    <p className="text-gray-600 mb-8">
                        قمنا بإرسال رابط إعادة تعيين كلمة المرور إلى <strong>{email}</strong>
                        <br />
                        يرجى التحقق من بريدك الإلكتروني واتباع التعليمات.
                    </p>
                    <Link to="/login" className="btn-primary inline-block">
                        العودة إلى تسجيل الدخول
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100 py-12 px-4">
            <div className="max-w-md w-full animate-fade-in">
                {/* Logo and Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                        <Stethoscope className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold gradient-text mb-2">استعادة كلمة المرور</h1>
                    <p className="text-gray-600">أدخل بريدك الإلكتروني لاستعادة حسابك</p>
                </div>

                {/* Forgot Password Form */}
                <div className="card-gradient">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                البريد الإلكتروني
                            </label>
                            <div className="relative">
                                <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field pr-12"
                                    required
                                    placeholder="example@email.com"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>جاري الإرسال...</span>
                                </>
                            ) : (
                                <>
                                    <span>إرسال رابط الاستعادة</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <p className="text-center text-gray-600">
                            تذكرت كلمة المرور؟{' '}
                            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors">
                                تسجيل الدخول
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="mt-6 text-center">
                    <Link to="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                        ← العودة إلى الصفحة الرئيسية
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword
