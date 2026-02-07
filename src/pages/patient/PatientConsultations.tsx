import { useState } from 'react'
import { Calendar, Clock, Video, FileText, Star, MoreVertical, X, Check } from 'lucide-react'

const PatientConsultations = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history'>('upcoming')

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'د. سارة علي',
      specialty: 'طبيب عام',
      date: '2026-01-22',
      time: '14:30',
      type: 'video',
      status: 'confirmed',
      price: '400 ج.م',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      id: 2,
      doctor: 'د. محمد أحمد',
      specialty: 'أخصائي قلب',
      date: '2026-01-25',
      time: '10:00',
      type: 'offline',
      status: 'pending',
      price: '700 ج.م',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300'
    }
  ]

  const historyAppointments = [
    {
      id: 3,
      doctor: 'د. فاطمة خالد',
      specialty: 'عيون',
      date: '2026-01-10',
      time: '09:00',
      type: 'video',
      status: 'completed',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      id: 4,
      doctor: 'د. كريم يوسف',
      specialty: 'أسنان',
      date: '2025-12-28',
      time: '16:00',
      type: 'offline',
      status: 'completed',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      id: 5,
      doctor: 'د. سارة علي',
      specialty: 'طبيب عام',
      date: '2025-12-15',
      time: '11:00',
      type: 'video',
      status: 'cancelled',
      rating: 0,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300'
    }
  ]

  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">استشاراتي</h1>
          <p className="text-gray-600">إدارة مواعيدك وسجل الزيارات السابقة</p>
        </div>
        <button className="btn-primary">
          + حجز موعد جديد
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-gray-100/80 backdrop-blur-sm rounded-xl mb-8 w-fit mx-auto lg:mx-0">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${activeTab === 'upcoming'
            ? 'bg-white text-primary-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
            }`}
        >
          المواعيد القادمة
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${activeTab === 'history'
            ? 'bg-white text-primary-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
            }`}
        >
          سجل الاستشارات
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'upcoming' ? (
          upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((apt) => (
              <div key={apt.id} className="card-gradient group hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* Date & Time */}
                  <div className="flex flex-col items-center justify-center bg-primary-50 p-4 rounded-xl min-w-[100px] text-center border-2 border-primary-100 group-hover:bg-primary-100 transition-colors">
                    <span className="text-xl font-bold text-primary-700">{apt.date.split('-')[2]}</span>
                    <span className="text-sm font-medium text-primary-600">مارس</span>
                    <div className="w-8 h-[1px] bg-primary-200 my-2"></div>
                    <span className="text-sm font-bold text-primary-700">{apt.time}</span>
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1 text-center md:text-right">
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                      <img src={apt.image} alt={apt.doctor} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">{apt.doctor}</h3>
                        <span className="text-sm text-primary-600 bg-primary-50 px-3 py-1 rounded-full font-medium border border-primary-100">
                          {apt.specialty}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500 mt-3 md:mr-[80px]">
                      <div className="flex items-center gap-1.5">
                        {apt.type === 'video' ? <Video className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                        <span>{apt.type === 'video' ? 'استشارة فيديو' : 'زيارة بالعيادة'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                        <span>{apt.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto mt-4 md:mt-0">
                    {apt.status === 'confirmed' ? (
                      <button className="btn-primary w-full md:w-auto flex items-center justify-center gap-2">
                        {apt.type === 'video' ? <Video className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                        <span>{apt.type === 'video' ? 'بدء المكالمة' : 'تأكيد الحضور'}</span>
                      </button>
                    ) : (
                      <div className="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium text-center border border-yellow-100">
                        في انتظار التأكيد
                      </div>
                    )}
                    <button className="px-4 py-2 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <X className="w-4 h-4" />
                      <span>إلغاء</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">لا توجد مواعيد قادمة</p>
              <button className="mt-4 text-primary-600 font-semibold hover:underline">حجز موعد جديد</button>
            </div>
          )
        ) : (
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
            {historyAppointments.map((apt, index) => (
              <div
                key={apt.id}
                className={`p-6 flex flex-col md:flex-row items-center gap-6 ${index !== historyAppointments.length - 1 ? 'border-b border-gray-100' : ''
                  } hover:bg-gray-50 transition-colors`}
              >
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <img src={apt.image} alt={apt.doctor} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 md:w-48">
                    <h4 className="font-bold text-gray-900">{apt.doctor}</h4>
                    <p className="text-sm text-gray-500">{apt.specialty}</p>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{apt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${apt.status === 'completed' ? 'bg-green-500' : 'bg-red-500'
                      }`}></span>
                    <span className={`text-sm ${apt.status === 'completed' ? 'text-green-700' : 'text-red-700'
                      }`}>
                      {apt.status === 'completed' ? 'مكتمل' : 'ملغي'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < apt.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto justify-end">
                  <button className="p-2 hover:bg-primary-50 rounded-lg text-primary-600 transition-colors" title="عرض التقرير">
                    <FileText className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PatientConsultations
