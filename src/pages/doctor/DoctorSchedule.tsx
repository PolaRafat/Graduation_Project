import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, Plus } from 'lucide-react'
import Avatar from '../../components/Avatar'

const DoctorSchedule = () => {
  const [currentDate] = useState(new Date())

  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
  const months = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ]

  const upcomingAppointments = [
    {
      id: 1,
      patient: 'سارة علي',
      time: '09:00 - 09:30',
      type: 'استشارة فيديو',
      status: 'confirmed',
      image: 'https://randomuser.me/api/portraits/women/2.jpg'
    },
    {
      id: 2,
      patient: 'أحمد محمد',
      time: '10:00 - 10:30',
      type: 'زيارة عيادة',
      status: 'pending',
      image: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    {
      id: 3,
      patient: 'منى عبدالله',
      time: '11:00 - 11:30',
      type: 'استشارة فيديو',
      status: 'confirmed',
      image: 'https://randomuser.me/api/portraits/women/4.jpg'
    },
    {
      id: 4,
      patient: 'خالد عمر',
      time: '02:00 - 02:30',
      type: 'زيارة عيادة',
      status: 'confirmed',
      image: 'https://randomuser.me/api/portraits/men/6.jpg'
    }
  ]

  // Helper to generate calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDay = new Date(year, month, 1).getDay()

    // Adjust for Arabic week start (Sunday is 0, which matches getDay)
    return { daysInMonth, firstDay }
  }

  const { daysInMonth, firstDay } = getDaysInMonth(currentDate)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-8rem)]">
      {/* Calendar Section */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">التقويم</h2>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
            <span className="text-lg font-bold text-gray-800">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 mb-4 text-center">
          {days.map(day => (
            <div key={day} className="text-sm font-semibold text-gray-500 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 flex-1 auto-rows-fr">
          {/* Empty cells for start of month */}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="p-2" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const isToday = day === new Date().getDate() &&
              currentDate.getMonth() === new Date().getMonth()
            const hasAppointments = [3, 15, 27].includes(day) // Mock data

            return (
              <div
                key={day}
                className={`
                            relative p-2 rounded-xl border border-gray-50 hover:border-primary-200 hover:bg-primary-50/50 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[80px]
                            ${isToday ? 'bg-primary-50 border-primary-200' : 'bg-white'}
                        `}
              >
                <span className={`
                            text-sm font-semibold mb-1 w-8 h-8 flex items-center justify-center rounded-full
                            ${isToday ? 'bg-primary-600 text-white' : 'text-gray-700'}
                        `}>
                  {day}
                </span>
                {hasAppointments && (
                  <div className="flex gap-1 justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Side Panel */}
      <div className="space-y-6">
        {/* Availability Card */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg shadow-primary-500/30">
          <h3 className="font-bold text-lg mb-2">إضافة موعد متاح</h3>
          <p className="text-primary-100 text-sm mb-6">حدد الأوقات التي تكون فيها متاحاً لاستقبال الحجوزات</p>
          <button className="w-full bg-white text-primary-700 py-3 rounded-xl font-bold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            إضافة وقت جديد
          </button>
        </div>

        {/* Upcoming List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">مواعيد اليوم</h3>
            <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-bold">
              {upcomingAppointments.length}
            </span>
          </div>

          <div className="space-y-4">
            {upcomingAppointments.map(apt => (
              <div key={apt.id} className="p-4 rounded-xl border border-gray-100 hover:border-primary-100 hover:bg-gray-50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={apt.patient} src={apt.image} size="md" />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{apt.patient}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${apt.type === 'استشارة فيديو' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                      {apt.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {apt.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorSchedule

