import React from 'react'
import { Shield, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Privacy = () => {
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
                                <Shield className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
                        </div>
                        <p className="text-primary-100 max-w-2xl">
                            نحن نقدر ثقتك بنا ونلتزم بحماية بياناتك الشخصية والطبية بأعلى معايير الأمان والخصوصية.
                        </p>
                    </div>

                    <div className="p-10 space-y-8 text-gray-700 leading-relaxed">
                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">1. جمع المعلومات</h2>
                            <p>
                                نقوم بجمع المعلومات التي تقدمها لنا عند التسجيل (مثل الاسم، رقم الهاتف، والبريد الإلكتروني) والمعلومات الطبية الضرورية لتقديم الاستشارات.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">2. استخدام المعلومات</h2>
                            <p>
                                نستخدم بياناتك لـ:
                            </p>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                                <li>تقديم الخدمات الطبية وإدارة المواعيد.</li>
                                <li>تحسين تجربة المستخدم على المنصة.</li>
                                <li>التواصل معك بشأن تحديثات الخدمة أو المواعيد.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">3. حماية البيانات</h2>
                            <p>
                                نطبق إجراءات أمنية صارمة لحماية بياناتك من الوصول غير المصرح به أو التغيير أو الإفشاء. يتم تشفير البيانات الحساسة.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">4. مشاركة البيانات</h2>
                            <p>
                                لا نقوم ببيع أو تأجير بياناتك الشخصية لأطراف ثالثة. قد نشارك المعلومات فقط مع الأطباء المعالجين لغرض تقديم الخدمة الطبية.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">5. حقوقك</h2>
                            <p>
                                لك الحق في الوصول إلى بياناتك الشخصية، تصحيحها، أو طلب حذفها في أي وقت من خلال إعدادات الحساب أو التواصل معنا.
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

export default Privacy
