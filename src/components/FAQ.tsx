import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'كيف يمكنني إجراء استشارة عبر الفيديو؟',
      answer: 'يمكنك حجز موعد مع طبيب متاح وستتلقى رابط للدخول إلى الاستشارة عبر الفيديو في الوقت المحدد.',
    },
    {
      question: 'هل يمكنني تحميل تقارير الفحوصات للطبيب؟',
      answer: 'نعم، يمكنك رفع ملفات الفحوصات والتحاليل الطبية من خلال صفحة الاستشارة قبل أو أثناء الجلسة.',
    },
    {
      question: 'هل الخدمات متوفرة على مدار الساعة؟',
      answer: 'نعم، المنصة متاحة على مدار الساعة، ولكن مواعيد الاستشارات تعتمد على توفر الأطباء.',
    },
    {
      question: 'هل يمكنني اختيار الطبيب بنفسي؟',
      answer: 'نعم، يمكنك تصفح قائمة الأطباء واختيار الطبيب المناسب حسب التخصص والتقييمات.',
    },
    {
      question: 'كيف يتم الحفاظ على سرية معلوماتي الطبية؟',
      answer: 'نستخدم أحدث تقنيات التشفير وأعلى معايير الأمان لحماية بياناتك الطبية وفقًا للقوانين المعمول بها.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq-section" className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">الأسئلة الشائعة</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-700 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl p-6 cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 flex-1 text-right">{faq.question}</h3>
                <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mr-4">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
              {openIndex === index && (
                <p className="text-gray-600 mt-4 text-right leading-relaxed">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

