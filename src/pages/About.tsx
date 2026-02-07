import { Link } from 'react-router-dom'
import { Heart, CheckCircle, Users, Shield, Clock, Award, Home } from 'lucide-react'

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl md:text-2xl font-bold gradient-text">من نحن</h1>
                    </div>
                    <Link to="/" className="btn-secondary px-4 py-2 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        <span>الرئيسية</span>
                    </Link>
                </div>
            </header>

            <div className="container mx-auto px-4 py-12">
                {/* Hero Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <div className="text-right">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mb-6 shadow-glow">
                            <Heart className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">منصة طبية رقمية شاملة</h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            نربط بين المرضى والأطباء المختصين عبر الإنترنت، لتقديم استشارات طبية موثوقة ومريحة من أي مكان
                        </p>
                    </div>
                    <div className="relative">
                        <img
                            src="/about-stethoscope.png"
                            alt="Stethoscope"
                            className="rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center">
                                <Award className="w-6 h-6 text-primary-600" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">جودة عالية</p>
                                <p className="text-xs text-gray-500">معايير عالمية</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="card-gradient">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mb-6">
                            <Award className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">رؤيتنا</h3>
                        <p className="text-gray-700 leading-relaxed">
                            أن نكون المنصة الطبية الرقمية الرائدة في المنطقة، نوفر حلولاً صحية مبتكرة تعتمد على الذكاء الاصطناعي، ونجعل الرعاية الصحية الجيدة متاحة للجميع بسهولة وأمان.
                        </p>
                    </div>

                    <div className="card-gradient">
                        <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-700 rounded-xl flex items-center justify-center mb-6">
                            <CheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">مهمتنا</h3>
                        <p className="text-gray-700 leading-relaxed">
                            تقديم خدمات استشارات طبية عن بُعد عالية الجودة من خلال فريق من الأطباء المعتمدين، مع الاستفادة من التكنولوجيا الحديثة لتحسين تجربة المريض وتسهيل الوصول إلى الرعاية الصحية.
                        </p>
                    </div>
                </div>

                {/* Features/Values */}
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">قيمنا ومميزاتنا</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="card text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-primary-600" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">أطباء معتمدون</h4>
                            <p className="text-gray-600 leading-relaxed">
                                نعمل مع أطباء مرخصين ومعتمدين في مختلف التخصصات الطبية
                            </p>
                        </div>

                        <div className="card text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">أمان وخصوصية</h4>
                            <p className="text-gray-600 leading-relaxed">
                                بياناتك الطبية محمية بأعلى معايير الأمان والخصوصية
                            </p>
                        </div>

                        <div className="card text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-16 h-16 bg-violet-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-8 h-8 text-violet-600" />
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">متاح 24/7</h4>
                            <p className="text-gray-600 leading-relaxed">
                                خدماتنا متاحة على مدار الساعة لتلبية احتياجاتك الصحية
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white">
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">95+</p>
                            <p className="text-primary-100">شريك طبي</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">450+</p>
                            <p className="text-primary-100">طبيب خبير</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">1,200+</p>
                            <p className="text-primary-100">مريض مسجل</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold mb-2">320+</p>
                            <p className="text-primary-100">استشارة ناجحة</p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <h3 className="text-3xl font-bold mb-4 text-gray-900">مستعد لبدء رحلتك الصحية؟</h3>
                    <p className="text-gray-600 mb-8 text-lg">انضم إلينا اليوم واحصل على استشارات طبية موثوقة</p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link to="/register" className="btn-primary px-8 py-4 text-lg">إنشاء حساب</Link>
                        <Link to="/doctors" className="btn-secondary px-8 py-4 text-lg">تصفح الأطباء</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
