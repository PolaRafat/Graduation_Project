import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, Heart, Home, MessageCircle } from 'lucide-react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission (frontend only - mock)
        alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.')
        setFormData({ name: '', email: '', phone: '', message: '' })
    }

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                            <MessageCircle className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl md:text-2xl font-bold gradient-text">اتصل بنا</h1>
                    </div>
                    <Link to="/" className="btn-secondary px-4 py-2 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        <span>الرئيسية</span>
                    </Link>
                </div>
            </header>

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">تواصل معنا</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        نحن هنا لمساعدتك. لا تتردد في التواصل معنا لأي استفسار أو مساعدة
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Contact Form */}
                    <div className="card">
                        <h2 className="text-2xl font-bold mb-6 text-gray-900">أرسل لنا رسالة</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">الاسم الكامل</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-field"
                                    placeholder="أدخل اسمك"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">البريد الإلكتروني</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="input-field"
                                    placeholder="example@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">رقم الهاتف</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="input-field"
                                    placeholder="+213 XXX XXX XXX"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">الرسالة</label>
                                <textarea
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    rows={5}
                                    className="input-field resize-none"
                                    placeholder="اكتب رسالتك هنا..."
                                />
                            </div>

                            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                                <Send className="w-5 h-5" />
                                <span>إرسال الرسالة</span>
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-6">
                        {/* Info Cards */}
                        <div className="card-gradient">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 text-gray-900">البريد الإلكتروني</h3>
                                    <p className="text-gray-600">support@medicalplatform.com</p>
                                    <p className="text-gray-600">info@medicalplatform.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="card-gradient">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 text-gray-900">الهاتف</h3>
                                    <p className="text-gray-600 direction-ltr">+213 XX XXX XXXX</p>
                                    <p className="text-gray-600">متاح يومياً من 8 صباحاً حتى 8 مساءً</p>
                                </div>
                            </div>
                        </div>

                        <div className="card-gradient">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-violet-700 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 text-gray-900">العنوان</h3>
                                    <p className="text-gray-600">القاهرة</p>
                                    <p className="text-gray-600">مصر</p>
                                </div>
                            </div>
                        </div>

                        {/* Business Hours */}
                        <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
                            <h3 className="font-bold text-lg mb-4 text-gray-900">ساعات العمل</h3>
                            <div className="space-y-2 text-gray-700">
                                <div className="flex justify-between">
                                    <span>الأحد - الخميس:</span>
                                    <span className="font-semibold">8:00 ص - 8:00 م</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>الجمعة - السبت:</span>
                                    <span className="font-semibold">9:00 ص - 6:00 م</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-16 text-center card-gradient max-w-3xl mx-auto">
                    <Heart className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">هل لديك أسئلة؟</h3>
                    <p className="text-gray-700 mb-6">
                        قد تجد إجابتك في صفحة الأسئلة الشائعة
                    </p>
                    <Link to="/" className="btn-primary inline-block">
                        عرض الأسئلة الشائعة
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Contact
