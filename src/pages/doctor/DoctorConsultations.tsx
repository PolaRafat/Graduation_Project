import { useState } from 'react'
import { Video, Calendar, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../../components/Avatar'

const DoctorConsultations = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('upcoming')

  const requests = [
    {
      id: 1,
      patient: 'كريم محمود',
      date: '1 فبراير 2026',
      time: '03:00 م',
      duration: '30 دقيقة',
      type: 'استشارة أولية',
      image: 'https://randomuser.me/api/portraits/men/5.jpg',
      reason: 'ألم مستمر في أسفل الظهر مع تنميل في الساق اليمنى'
    },
    {
      id: 2,
      patient: 'سعاد حسن',
      date: '1 فبراير 2026',
      time: '04:30 م',
      duration: '45 دقيقة',
      type: 'متابعة علاج',
      image: 'https://randomuser.me/api/portraits/women/6.jpg',
      reason: 'متابعة نتائج التحاليل وتعديل جرعة الدواء'
    }
  ]

  const history = [
    {
      id: 3,
      patient: 'أحمد محمد',
      date: '31 يناير 2026',
      status: 'completed',
      notes: 'تم وصف مضاد حيوي وراحة لمدة 3 أيام'
    },
    {
      id: 4,
      patient: 'منى عبدالله',
      date: '30 يناير 2026',
      status: 'cancelled',
      notes: 'إلغاء من قبل المريض'
    }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">الاستشارات الطبية</h1>
          <p className="text-gray-500 mt-1">إدارة استشارات الفيديو والمتابعات عن بعد</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px - 4 py - 2 rounded - lg text - sm font - bold transition - all ${activeTab === 'upcoming' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              } `}
          >
            القادمة
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px - 4 py - 2 rounded - lg text - sm font - bold transition - all ${activeTab === 'history' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              } `}
          >
            السجل
          </button>
        </div>
      </div>

      {activeTab === 'upcoming' && (
        <div className="space-y-6">
          {requests.map((req) => (
            <div key={req.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6">
              {/* Patient Info */}
              <div className="flex-1">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar name={req.patient} src={req.image} size="lg" className="rounded-2xl" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{req.patient}</h3>
                    <p className="text-sm text-gray-500 mb-2">{req.type}</p>
                    <span className="inline-flex items-center gap-1 text-blue-600 px-2 py-1 rounded-md text-xs font-medium bg-blue-50">
                      <Video className="w-3 h-3" />
                      فيديو
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    <span className="font-bold text-gray-900">سبب الزيارة: </span>
                    {req.reason}
                  </p>
                </div>
              </div>

              {/* Timing & Actions */}
              <div className="flex flex-col justify-between border-t md:border-t-0 md:border-r border-gray-100 pt-6 md:pt-0 md:pr-6 md:w-72">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      التاريخ
                    </span>
                    <span className="font-semibold text-gray-900">{req.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      الوقت
                    </span>
                    <span className="font-semibold text-gray-900">{req.time}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      المدة
                    </span>
                    <span className="font-semibold text-gray-900">{req.duration}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="btn-primary w-full py-2.5 shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2">
                    <Video className="w-4 h-4" />
                    بدء الاستشارة
                  </button>
                  <button className="w-full py-2.5 text-gray-500 font-medium hover:bg-gray-50 rounded-xl transition-colors">
                    إعادة جدولة
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">المريض</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">التاريخ</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">الحالة</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">ملاحظات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {history.map(item => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="py-4 px-6 font-medium text-gray-900">{item.patient}</td>
                  <td className="py-4 px-6 text-sm text-gray-600">{item.date}</td>
                  <td className="py-4 px-6">
                    <span className={`px - 2 py - 1 rounded - full text - xs font - bold ${item.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      } `}>
                      {item.status === 'completed' ? 'مكتملة' : 'ملغية'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-500 max-w-xs truncate">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default DoctorConsultations

