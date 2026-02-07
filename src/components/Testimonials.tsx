import { useState } from 'react'
import { Star, ChevronRight, ChevronLeft } from 'lucide-react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'كمال رفيق',
      location: 'سطيف - الجزائر',
      location: 'القاهرة - مصر',
      rating: 4,
      text: 'استفدت كثيرًا من الاستشارات الطبية عبر الموقع، خاصة مع ضيق الوقت وصعوبة الذهاب للعيادات. أتمنى فقط إضافة مزيد من التخصصات في المستقبل.',
      avatar: 'ك',
      avatarColor: 'bg-yellow-100',
    },
    {
      name: 'ليلى مسعود',
      location: 'الإسكندرية - مصر',
      rating: 5,
      text: 'فكرة رائعة جدًا وتم تنفيذها بشكل ممتاز. واجهة الموقع أنيقة وسهلة التصفح، وتمكنت من إيجاد الطبيب المناسب بسرعة. خدمة تستحق الإشادة والتقدير.',
      avatar: 'ل',
      avatarColor: 'bg-purple-100',
    },
    {
      name: 'هشام بوزيد',
      location: 'الجيزة - مصر',
      rating: 5,
      text: 'أنا من الأشخاص الذين يترددون في استخدام الخدمات الإلكترونية، لكن هذا الموقع غير رأيي تمامًا. حجزت موعدًا وتمت الاستشارة بكل احترافية وراحة.',
      avatar: 'ه',
      avatarColor: 'bg-green-100',
    },
    {
      name: 'أمينة عبد القادر',
      location: 'المنصورة - مصر',
      rating: 4,
      text: 'الخدمة جيدة جدًا وسهلة الاستخدام، تمكنت من التواصل مع طبيب مختص في دقائق فقط دون الحاجة إلى التنقل. الدعم الفني كان متعاونًا جدًا أيضًا.',
      avatar: 'أ',
      avatarColor: 'bg-blue-100',
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">اراء عملائنا</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-700 mx-auto"></div>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(currentIndex, Math.min(currentIndex + 3, testimonials.length)).map((testimonial, index) => (
              <div key={index} className="card-gradient">
                <div className="text-6xl text-gray-200 mb-4">"</div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                        }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${testimonial.avatarColor} rounded-full flex items-center justify-center text-gray-700 font-bold text-lg`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${Math.floor(currentIndex / 3) === Math.floor(index / 3)
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="text-center mt-8">
            <button className="btn-primary">عرض المزيد</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

