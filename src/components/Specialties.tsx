import { Ear, Heart, Brain, Bone, Eye, Smile, Baby, Layers } from 'lucide-react'

const Specialties = () => {
  const specialties = [
    { icon: Bone, name: 'العظام والمفاصل', color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { icon: Layers, name: 'الأمراض الجلدية', color: 'text-cyan-600', bgColor: 'bg-cyan-100' },
    { icon: Baby, name: 'طب الأطفال', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { icon: Heart, name: 'طب القلب', color: 'text-pink-600', bgColor: 'bg-pink-100' },
    { icon: Brain, name: 'طب الأعصاب', color: 'text-violet-600', bgColor: 'bg-violet-100' },
    { icon: Eye, name: 'طب العيون', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
    { icon: Ear, name: 'الأنف والأذن', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    { icon: Smile, name: 'طب الأسنان', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">تصفح حسب التخصص</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-700 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {specialties.map((specialty, index) => {
            const Icon = specialty.icon
            return (
              <div
                key={index}
                className={`${specialty.bgColor} rounded-2xl p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-primary-200`}
              >
                <div className={`w-16 h-16 ${specialty.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-8 h-8 ${specialty.color}`} />
                </div>
                <p className="text-sm md:text-base font-semibold text-gray-800">{specialty.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Specialties

