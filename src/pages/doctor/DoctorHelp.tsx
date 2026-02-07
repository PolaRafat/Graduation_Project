import { HelpCircle, MessageSquare, Mail, Phone, Book, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const DoctorHelp = () => {
    const [openFAQ, setOpenFAQ] = useState<number | null>(null)

    const faqs = [
        {
            question: 'كيف يمكنني تحديث جدول مواعيدي؟',
            answer: 'يمكنك تحديث جدول مواعيدك من خلال قسم "المواعيد" في القائمة الجانبية. يمكنك إضافة أوقات متاحة جديدة أو حذف أوقات موجودة.'
        },
        {
            question: 'كيف أستلم مدفوعاتي؟',
            answer: 'يتم تحويل المدفوعات إلى حسابك البنكي المسجل في نهاية كل أسبوع. يمكنك متابعة المعاملات المالية من قسم "المالية".'
        },
        {
            question: 'كيف أتواصل مع المرضى؟',
            answer: 'يمكنك التواصل مع مرضاك من خلال نظام الدردشة المدمج في المنصة، أو عبر الاستشارات المرئية.'
        },
        {
            question: 'هل يمكنني تغيير معلومات ملفي الشخصي؟',
            answer: 'نعم، يمكنك تحديث معلوماتك المهنية في أي وقت من قسم "الإعدادات".'
        },
    ]

    const contactOptions = [
        {
            icon: Phone,
            title: 'الدعم الفني',
            description: '+966 50 999 8888',
            action: 'اتصل الآن'
        },
        {
            icon: Mail,
            title: 'بريد الدعم',
            description: 'doctor-support@shifaouk.com',
            action: 'أرسل رسالة'
        },
        {
            icon: MessageSquare,
            title: 'دعم مباشر',
            description: 'متاح للأطباء 24/7',
            action: 'ابدأ المحادثة'
        },
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HelpCircle className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">المساعدة والدعم</h1>
                <p className="text-gray-600">فريق الدعم متاح لمساعدتك</p>
            </motion.div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {contactOptions.map((option, index) => {
                    const Icon = option.icon
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300"
                        >
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Icon className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{option.title}</h3>
                            <p className="text-sm text-gray-600 mb-4">{option.description}</p>
                            <button className="btn-primary w-full">{option.action}</button>
                        </motion.div>
                    )
                })}
            </div>

            {/* FAQs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100"
            >
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <Book className="w-6 h-6 text-primary-600" />
                        <h2 className="text-xl font-bold text-gray-900">الأسئلة الشائعة</h2>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    {faqs.map((faq, index) => (
                        <div key={index} className="p-6">
                            <button
                                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                                className="w-full flex items-center justify-between text-right hover:text-primary-600 transition-colors duration-200"
                            >
                                <span className="font-semibold text-gray-900">{faq.question}</span>
                                <ChevronDown
                                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${openFAQ === index ? 'transform rotate-180' : ''
                                        }`}
                                />
                            </button>
                            {openFAQ === index && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-4 text-gray-600"
                                >
                                    {faq.answer}
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}

export default DoctorHelp
