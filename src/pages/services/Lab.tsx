import { motion } from 'framer-motion'
import { Microscope, Activity, Home, Phone, CalendarCheck, FileText, FlaskConical } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../../components/Footer'

const Lab = () => {
    const popularTests = [
        { title: 'صورة دم كاملة CBC', price: '200 ج.م', time: '12 ساعة' },
        { title: 'وظائف كبد وكلى', price: '450 ج.م', time: '24 ساعة' },
        { title: 'فحص الدهون الكامل', price: '300 ج.م', time: '24 ساعة' },
        { title: 'فيتامين د', price: '550 ج.م', time: '48 ساعة' },
        { title: 'سكر تراكمي HbA1c', price: '150 ج.م', time: '4 ساعات' },
        { title: 'فحص الغدة الدرقية', price: '400 ج.م', time: '24 ساعة' },
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="bg-gradient-to-br from-indigo-700 to-purple-800 text-white py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-xl">
                            <Microscope className="w-10 h-10 text-indigo-300" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            مختبرات التحاليل الطبية
                        </h1>
                        <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-10">
                            دقة في النتائج، سرعة في الأداء، وأسعار تنافسية.
                            نقدم خدمة سحب العينات من المنزل لراحتكم.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="btn-secondary bg-white text-indigo-700 hover:bg-indigo-50 px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg">
                                <Home className="w-5 h-5" />
                                <span>طلب زيارة منزلية</span>
                            </button>
                            <button className="btn-outline border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2">
                                <FileText className="w-5 h-5" />
                                <span>عرض النتائج</span>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="container mx-auto px-4 py-16 -mt-10 relative z-20">
                <div className="grid md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-indigo-500"
                    >
                        <Home className="w-10 h-10 text-indigo-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">سحب عينات من المنزل</h3>
                        <p className="text-gray-600">نوفر طاقم تمريض محترف لسحب العينات من منزلك بأسعار رمزية.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-purple-500"
                    >
                        <Activity className="w-10 h-10 text-purple-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">نتائج دقيقة وسريعة</h3>
                        <p className="text-gray-600">أحدث الأجهزة العالمية لضمان دقة النتائج، واستلام النتائج عبر التطبيق.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-pink-500"
                    >
                        <FlaskConical className="w-10 h-10 text-pink-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">باقات الفحص الشامل</h3>
                        <p className="text-gray-600">باقات متنوعة للفحص الدوري ومتابعة الأمراض المزمنة بخصومات مميزة.</p>
                    </motion.div>
                </div>
            </div>

            {/* Popular Tests List */}
            <div className="container mx-auto px-4 py-8 mb-12">
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">التحاليل الأكثر طلباً</h2>
                        <Link to="#" className="text-indigo-600 font-semibold hover:underline">عرض كل التحاليل</Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {popularTests.map((test, i) => (
                            <div key={i} className="border border-gray-100 rounded-xl p-4 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all flex justify-between items-center group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                                        <FlaskConical className="w-5 h-5 text-gray-500 group-hover:text-indigo-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{test.title}</h4>
                                        <p className="text-xs text-gray-500">{test.time}</p>
                                    </div>
                                </div>
                                <span className="font-bold text-indigo-600">{test.price}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Lab
