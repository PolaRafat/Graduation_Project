import { Link } from 'react-router-dom'
import { Stethoscope, Heart, Search, Microscope, Pill, Baby, Home, ArrowLeft } from 'lucide-react'

const Services = () => {
    const services = [
        {
            icon: Stethoscope,
            title: 'استشارات طبية',
            description: 'تواصل مع أفضل الأطباء في مختلف التخصصات واحصل على استشارة طبية دقيقة أونلاين.',
            color: 'from-blue-500 to-blue-700',
            bg: 'bg-blue-50',
            text: 'text-blue-600',
            link: '/doctors'
        },
        {
            icon: Microscope,
            title: 'تحاليل طبية',
            description: 'خدمة سحب العينات من المنزل، نتائج دقيقة وسريعة تصلك إلى هاتفك مباشرة.',
            color: 'from-purple-500 to-purple-700',
            bg: 'bg-purple-50',
            text: 'text-purple-600',
            link: '/services/lab'
        },
        {
            icon: Pill,
            title: 'صيدلية أونلاين',
            description: 'اطلب أدويتك ومستلزماتك الطبية ونوصلها لباب بيتك بأسرع وقت.',
            color: 'from-green-500 to-green-700',
            bg: 'bg-green-50',
            text: 'text-green-600',
            link: '/services/pharmacy'
        },
        {
            icon: Baby,
            title: 'رعاية منزلية',
            description: 'خدمات تمريضية ورعاية صحية متكاملة لكبار السن والأطفال في راحة منزلك.',
            color: 'from-rose-500 to-rose-700',
            bg: 'bg-rose-50',
            text: 'text-rose-600',
            link: '/contact'
        }
    ]

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold gradient-text">خدماتنا</h1>
                    </div>
                    <Link to="/" className="btn-secondary px-4 py-2 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        <span>الرئيسية</span>
                    </Link>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative py-16 bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">رعاية صحية شاملة بين يديك</h1>
                    <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
                        نقدم لك مجموعة متكاملة من الخدمات الطبية لتلبية جميع احتياجاتك الصحية بكل سهولة وراحة وأمان.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 -mt-10 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, index) => {
                            const Icon = service.icon
                            return (
                                <div key={index} className="card group hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex items-start gap-6">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br ${service.color} group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                                                {service.description}
                                            </p>
                                            <Link to={service.link} className={`inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all ${service.text}`}>
                                                <span>اكتشف المزيد</span>
                                                <ArrowLeft className="w-5 h-5" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">هل تبحث عن طبيب متخصص؟</h2>
                            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                                لدينا نخبة من أفضل الأطباء في مصر جاهزون لمساعدتك. احجز موعدك الآن بكل سهولة.
                            </p>
                            <Link to="/doctors" className="btn-primary bg-white text-gray-900 hover:bg-gray-100 border-0 px-8 py-4 text-lg inline-flex items-center gap-2">
                                <Search className="w-5 h-5" />
                                <span>ابحث عن طبيب الآن</span>
                            </Link>
                        </div>
                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services
