import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Stethoscope, Users, Shield, Clock, Video, Heart, ArrowLeft, Search, Calendar, FileText, Sparkles, MessageSquare, Star } from 'lucide-react'
import Statistics from '../components/Statistics'
import Specialties from '../components/Specialties'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import FeaturedDoctors from '../components/FeaturedDoctors'
import AuthModal from '../components/AuthModal'
import FloatingChatWidget from '../components/FloatingChatWidget'
import { motion } from 'framer-motion'
import { fadeInUp, fadeInLeft, fadeInRight, scaleUp, float, staggerContainer } from '../utils/animations'

const Home = () => {
  const { isAuthenticated, user } = useAuthStore()
  const navigate = useNavigate()
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login')
  const [symptomInput, setSymptomInput] = useState('')

  const handleDiagnoseClick = () => {
    if (symptomInput.trim()) {
      navigate(`/ai-assistant?symptom=${encodeURIComponent(symptomInput)}`)
    } else {
      navigate('/ai-assistant')
    }
  }

  if (isAuthenticated && user) {
    const dashboardPath = `/${user.role}`
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-50">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleUp}
          className="text-center"
        >
          <div className="mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-2 gradient-text">مرحباً بك، {user.name}</h1>
            <p className="text-gray-600">نتمنى لك تجربة ممتعة معنا</p>
          </div>
          <Link to={dashboardPath}>
            <motion.div
              className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>الذهاب إلى لوحة التحكم</span>
              <ArrowLeft className="w-5 h-5" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass-effect sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <h1 className="text-lg md:text-2xl font-bold gradient-text">المنصة الطبية الرقمية</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">الرئيسية</Link>
            <Link to="/ai-assistant" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">المساعد الذكي</Link>
            <Link to="/doctors" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">الأطباء</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">من نحن</Link>
            <Link to="/services" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">خدماتنا</Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">اتصل بنا</Link>
          </nav>
          <div className="flex gap-2 md:gap-3">
            <button
              onClick={() => {
                setAuthModalMode('login')
                setAuthModalOpen(true)
              }}
              className="btn-secondary text-sm md:text-base px-3 md:px-4 py-2"
            >
              تسجيل الدخول
            </button>
            <button
              onClick={() => {
                setAuthModalMode('register')
                setAuthModalOpen(true)
              }}
              className="btn-primary text-sm md:text-base px-3 md:px-4 py-2"
            >
              إنشاء حساب
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Side - Doctor Image */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
              className="relative hidden md:block mt-8"
            >
              <div className="relative z-10 text-center">
                <img
                  src="/hero-doctor.png"
                  alt="Doctor"
                  className="h-[500px] w-auto object-contain mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />

                <motion.div
                  variants={float}
                  animate="animate"
                  className="absolute top-20 right-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-3 border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-bold text-gray-800">4.9/5 ممتاز</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 font-medium">تقييم الخدمة</p>
                </motion.div>

                <motion.div
                  variants={float}
                  animate="animate"
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-32 left-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-3 border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-bold text-gray-800">أطباء معتمدون</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 font-medium">+500 طبيب</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
              className="text-right md:text-right"
            >
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft mb-6">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">مستقبلك الصحي يبدأ هنا</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 leading-tight">
                استشارة طبية
                <span className="block gradient-text mt-2">بلمسة زر واحدة</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 mb-2">
                دع الذكاء الاصطناعي يحلل أعراضك ويوجهك لأفضل الأطباء المختصين.
              </p>
              <p className="text-lg md:text-xl gradient-text font-semibold mb-8">
                رعاية صحية متكاملة.
              </p>

              {/* AI Symptom Search */}
              <motion.div
                variants={scaleUp}
                className="bg-white rounded-2xl shadow-xl p-2 mb-6 flex gap-2"
              >
                <input
                  type="text"
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleDiagnoseClick()}
                  placeholder="اكتب الأعراض هنا (مثال: ألم في الرأس...)"
                  className="flex-1 px-4 py-4 text-right border-0 focus:outline-none text-gray-700"
                />
                <button
                  onClick={handleDiagnoseClick}
                  className="btn-primary px-6 py-4 flex items-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  <span>تشخيص الآن</span>
                </button>
              </motion.div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full border-2 border-white"></div>
                  ))}
                </div>
                <span>أكثر من 10,000 مريض يثقون بنا</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
        <Statistics />
      </motion.div>

      {/* Integrated Medical Solutions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">حلول طبية متكاملة</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-700 mx-auto"></div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="card-gradient">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">حجز المواعيد</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                تصفح جداول الأطباء واحجز الموعد المناسب لك بضغطة زر.
              </p>
              <Link to="/doctors" className="text-primary-600 font-semibold hover:underline inline-flex items-center gap-2">
                اكتشف المزيد
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="card-gradient bg-gradient-to-br from-primary-600 to-primary-700 text-white border-0">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">استشارة طبية عن بعد</h3>
              <p className="text-primary-100 mb-6 leading-relaxed">
                تحدث مع طبيبك صوت وصورة بخصوصية تامة ومن منزلك.
              </p>
              <Link to="/doctors" className="text-white font-semibold hover:underline inline-flex items-center gap-2">
                اكتشف المزيد
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Electronic Medical Record & Smart Assistant */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="card-gradient">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">السجل الطبي الإلكتروني</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                احتفظ بتاريخك المرضي وصفاتك الطبية في مكان آمن.
              </p>
              <Link to="/register" className="text-primary-600 font-semibold hover:underline inline-flex items-center gap-2">
                اكتشف المزيد
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="card-gradient">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">المساعد الذكي</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                حلل نتائج تحاليلك واستقبل نصائح فورية عبر الشات الذكي.
              </p>
              <Link to="/ai-assistant" className="text-primary-600 font-semibold hover:underline inline-flex items-center gap-2">
                اكتشف المزيد
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Browse by Specialty */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
        <Specialties />
      </motion.div>

      {/* Featured Doctors Section */}
      <FeaturedDoctors />

      {/* FAQ */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
        <FAQ />
      </motion.div>

      {/* Doctor Registration CTA */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              هل أنت طبيب أو أخصائي متميز؟
            </h2>
            <p className="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
              انضم إلى شبكتنا الطبية الرائدة ووسع نطاق تأثيرك الإيجابي. نقدم لك منصة متطورة، وصولًا أوسع للمرضى، ودعماً كاملاً لتتمكن من تقديم أفضل رعاية صحية بكل سهولة ومرونة. سجل الآن وكن جزءًا من مستقبل الطب الرقمي.
            </p>
            <Link to="/new-doctor" className="btn-secondary bg-white text-primary-700 hover:bg-gray-50 text-lg px-8 py-4 inline-flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              <span>سجل كطبيب الآن</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
        <Testimonials />
      </motion.div>

      {/* Features */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16">
            <h3 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4 gradient-text">مميزات المنصة</h3>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              نوفر لك تجربة طبية رقمية متكاملة وآمنة
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
          >
            {[
              { icon: Users, title: 'أطباء معتمدون', desc: 'فريق من الأطباء المعتمدين في مختلف التخصصات الطبية مع سنوات من الخبرة' },
              { icon: Clock, title: 'استشارات فورية', desc: 'احصل على استشارة طبية في دقائق معدودة، متاح على مدار الساعة' },
              { icon: Shield, title: 'أمان وخصوصية', desc: 'بياناتك محمية بأعلى معايير الأمان والخصوصية الطبية' }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeInUp} className="card-gradient text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-glow transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleUp}
            className="max-w-2xl mx-auto text-center card-gradient"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
              لم تجد الإجابة التي تبحث عنها؟
            </h2>
            <Link to="/contact" className="btn-primary inline-block">
              تواصل مع الدعم الفني
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">أحدث المقالات</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-700"></div>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
              <span>مشاهدة الكل</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'كيف تحافظ على صحة قلبك؟',
                desc: 'نصائح طبية هامة للحفاظ على صحة القلب والوقاية من الأمراض المزمنة.',
                date: '12 يناير 2026',
                image: 'bg-red-100'
              },
              {
                title: 'أهمية التغذية السليمة',
                desc: 'دليلك الشامل لنظام غذائي صحي ومتوازن يعزز مناعتك ونشاطك اليومي.',
                date: '10 يناير 2026',
                image: 'bg-green-100'
              },
              {
                title: 'الصحة النفسية والحياة',
                desc: 'كيف تؤثر الصحة النفسية على جودة حياتك وكيفية التعامل مع ضغوط العمل.',
                date: '8 يناير 2026',
                image: 'bg-blue-100'
              }
            ].map((post, i) => (
              <motion.div key={i} variants={fadeInUp} className="card group hover:-translate-y-1 transition-all duration-300">
                <div className={`h-48 rounded-xl mb-4 ${post.image} flex items-center justify-center`}>
                  <FileText className="w-12 h-12 text-gray-400" />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{post.desc}</p>
                <Link to={`/blog/${i + 1}`} className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm">
                  <span>اقرأ المزيد</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/blog" className="btn-secondary inline-flex items-center gap-2">
              <span>مشاهدة الكل</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />

      {/* Floating Chat Widget */}
      <FloatingChatWidget />
    </div>
  )
}

export default Home
