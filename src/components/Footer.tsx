import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Mail, Phone, Linkedin, Instagram, Twitter, Facebook, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(newsletterEmail)) {
      toast.error('يرجى إدخال بريد إلكتروني صحيح')
      return
    }

    toast.success('تم الاشتراك في النشرة الطبية بنجاح!')
    setNewsletterEmail('')
  }

  return (
    <footer className="bg-gradient-to-br from-primary-800 to-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4">النشرة الطبية</h3>
            <p className="text-primary-100 mb-4 text-sm">
              اشترك للحصول على آخر النصائح الطبية والعروض الحصرية.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              />
              <button
                type="submit"
                className="btn-primary bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <span>اشتراك</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* For Patients */}
          <div>
            <h3 className="text-xl font-bold mb-4 border-b-2 border-primary-600 pb-2 inline-block">
              للمرضى
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/patient/search" className="text-primary-100 hover:text-white transition-colors">
                  حجز موعد
                </Link>
              </li>
              <li>
                <a href="#faq" className="text-primary-100 hover:text-white transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <Link to="/login" className="text-primary-100 hover:text-white transition-colors">
                  تسجيل الدخول
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-primary-100 hover:text-white transition-colors">
                  إنشاء حساب
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 border-b-2 border-primary-600 pb-2 inline-block">
              روابط هامة
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-100 hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <a href="#about" className="text-primary-100 hover:text-white transition-colors">
                  عن المنصة
                </a>
              </li>
              <li>
                <Link to="/patient/search" className="text-primary-100 hover:text-white transition-colors">
                  الأطباء
                </Link>
              </li>
              <li>
                <a href="#blog" className="text-primary-100 hover:text-white transition-colors">
                  المدونة الطبية
                </a>
              </li>
            </ul>
          </div>

          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-primary-300" />
              <h3 className="text-2xl font-bold">المنصة الطبية الرقمية</h3>
            </div>
            <p className="text-primary-100 text-sm mb-6">
              منصتك الأولى للرعاية الصحية. نربطك بأفضل الأطباء ونوفر لك تجربة حجز سلسة وآمنة للحفاظ على صحتك وصحة عائلتك.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary-300" />
                <span className="text-primary-100">+213 555 123 456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary-300" />
                <span className="text-primary-100">contact@platform.dz</span>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-200 text-sm text-center md:text-right">
              © 2025 المنصة الطبية الرقمية. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-4 text-primary-200 text-sm">
              <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

