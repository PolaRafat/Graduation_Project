import React from 'react'
import { FileText, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Terms = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pt-8 pb-12 px-4" dir="rtl">
            <div className="max-w-4xl w-full mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold mb-8 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                    <span>العودة للرئيسية</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2rem] shadow-xl overflow-hidden"
                >
                    <div className="bg-primary-600 p-10 text-white">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold">الشروط والأحكام</h1>
                        </div>
                        <p className="text-primary-100 max-w-2xl">
                            يرجى قراءة هذه الشروط بعناية قبل استخدام منصة شفاؤك. استخدامك للمنصة يعتبر موافقة ضمنية على هذه الشروط.
                        </p>
                    </div>

                    <div className="p-10 space-y-8 text-gray-700 leading-relaxed">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">1. مقدمة</h2>
                            <p>
                                مرحباً بكم في منصة شفاؤك. تقدم هذه المنصة خدمات طبية إلكترونية تهدف إلى تسهيل التواصل بين المرضى والأطباء.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">2. الحسابات والتسجيل</h2>
                            <p>
                                عند التسجيل في الموقع، يجب عليك تقديم معلومات صحيحة ودقيقة. أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">3. الخدمات الطبية</h2>
                            <p>
                                المنصة توفر وسيلة للتواصل مع الأطباء وحجز المواعيد. لا تعتبر المنصة بديلاً عن الرعاية الطبية الطارئة. في حالات الطوارئ، يرجى التوجه إلى أقرب مستشفى.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">4. الملكية الفكرية</h2>
                            <p>
                                جميع المحتويات الموجودة على الموقع هي ملك لمنصة شفاؤك ومحمية بموجب قوانين حقوق النشر.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">5. التعديلات</h2>
                            <p>
                                نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إشعار المستخدمين بأي تغييرات جوهرية.
                            </p>
                        </section>

                        <div className="pt-8 border-t border-gray-100 flex justify-end">
                            <p className="text-sm text-gray-500">آخر تحديث: 1 فبراير 2026</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Terms
