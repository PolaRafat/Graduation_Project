import { motion } from 'framer-motion'
import { Search, Upload, Pill, Truck, Clock, Shield, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../../components/Footer'

const Pharmacy = () => {
    const products = [
        { name: 'فيتامين سي 1000', price: '150 ج.م', image: 'bg-orange-100', cat: 'فيتامينات' },
        { name: 'بانادول اكسترا', price: '45 ج.م', image: 'bg-blue-100', cat: 'مسكنات' },
        { name: 'اوميجا 3', price: '280 ج.م', image: 'bg-yellow-100', cat: 'مكملات' },
        { name: 'كريم مرطب', price: '120 ج.م', image: 'bg-pink-100', cat: 'عناية بالبشرة' },
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                            <Truck className="w-5 h-5 text-emerald-300" />
                            <span className="font-semibold">توصيل مجاني للطلبات فوق 500 ج.م</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            صيدليتك أونلاين
                            <br />
                            <span className="text-emerald-200">أقرب وأسرع</span>
                        </h1>
                        <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
                            اطلب أدويتك ومستحضرات التجميل من منزلك، وسنوصلها إليك في أسرع وقت.
                            يمكنك أيضاً تصوير الروشتة وسنقوم بتجهيزها لك.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <label className="btn-secondary bg-white text-emerald-700 hover:bg-emerald-50 cursor-pointer flex items-center gap-2 px-8 py-4 rounded-xl text-lg shadow-lg transform hover:-translate-y-1 transition-all">
                                <Upload className="w-6 h-6" />
                                <span>رفع الروشتة</span>
                                <input type="file" className="hidden" accept="image/*" />
                            </label>
                            <button className="btn-outline border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg flex items-center gap-2">
                                <Pill className="w-6 h-6" />
                                <span>تصفح الأدوية</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Search Box Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white text-gray-800 p-8 rounded-3xl shadow-2xl relative"
                    >
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>

                        <h3 className="text-2xl font-bold mb-6 text-gray-900">ابحث عن دواء</h3>
                        <div className="relative mb-6">
                            <input
                                type="text"
                                placeholder="اسم الدواء أو المادة الفعالة..."
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-lg"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            {['أدوية', 'فيتامينات', 'عناية'].map((cat, i) => (
                                <button key={i} className="bg-gray-50 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent py-3 rounded-xl font-medium transition-all">
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3 text-sm text-gray-500 bg-emerald-50 p-4 rounded-xl">
                            <Shield className="w-5 h-5 text-emerald-600" />
                            <p>جميع الأدوية مرخصة ومن مصادر موثوقة 100%</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Benefits */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Clock, title: 'توصيل سريع', desc: 'توصيل خلال 60 دقيقة داخل القاهرة والجيزة' },
                        { icon: Shield, title: 'أدوية أصلية', desc: 'نضمن لك سلامة وجودة جميع المنتجات الطبية' },
                        { icon: CheckCircle, title: 'صيادلة متخصصون', desc: 'فريق من الصيادلة جاهز للرد على استفساراتك 24/7' },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-emerald-100 text-center group hover:-translate-y-1 transition-all"
                        >
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <item.icon className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Featured Products */}
            <div className="container mx-auto px-4 py-8 mb-12">
                <h2 className="text-3xl font-bold mb-8 text-gray-900 border-r-4 border-emerald-500 pr-4">الأكثر مبيعاً</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {products.map((product, i) => (
                        <div key={i} className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all group">
                            <div className={`h-48 ${product.image} rounded-xl mb-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                                <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-gray-600">
                                    {product.cat}
                                </div>
                            </div>
                            <h4 className="font-bold text-lg mb-1">{product.name}</h4>
                            <div className="flex items-center justify-between mt-3">
                                <span className="text-emerald-600 font-bold">{product.price}</span>
                                <button className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Pharmacy
