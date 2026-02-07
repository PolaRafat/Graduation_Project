import { useState } from 'react'
import { Search, Phone, Mail, Calendar } from 'lucide-react'
import Avatar from '../../components/Avatar'

const DoctorPatients = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const patients = [
    {
      id: 1,
      name: 'أحمد محمد',
      age: 28,
      gender: 'ذكر',
      lastVisit: '2026-01-25',
      diagnosis: 'ارتفاع ضغط الدم',
      status: 'active',
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      phone: '0599123456',
      email: 'ahmed@example.com'
    },
    {
      id: 2,
      name: 'سارة علي',
      age: 34,
      gender: 'أنثى',
      lastVisit: '2026-01-20',
      diagnosis: 'سكري من النوع الثاني',
      status: 'active',
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      phone: '0599654321',
      email: 'sara@example.com'
    },
    {
      id: 3,
      name: 'محمد خالد',
      age: 45,
      gender: 'ذكر',
      lastVisit: '2025-12-15',
      diagnosis: 'فحوصات دورية',
      status: 'inactive',
      image: 'https://randomuser.me/api/portraits/men/3.jpg',
      phone: '0599987654',
      email: 'mohamed@example.com'
    },
    {
      id: 4,
      name: 'منى عبدالله',
      age: 39,
      gender: 'أنثى',
      lastVisit: '2026-01-28',
      diagnosis: 'حساسية موسمية',
      status: 'new',
      image: 'https://randomuser.me/api/portraits/women/4.jpg',
      phone: '0599112233',
      email: 'mona@example.com'
    },
    {
      id: 5,
      name: 'كريم محمود',
      age: 52,
      gender: 'ذكر',
      lastVisit: '2026-01-10',
      diagnosis: 'آلام الظهر',
      status: 'active',
      image: 'https://randomuser.me/api/portraits/men/5.jpg',
      phone: '0599445566',
      email: 'karim@example.com'
    }
  ]

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.includes(searchTerm) || patient.phone.includes(searchTerm)
    const matchesFilter = selectedFilter === 'all' || patient.status === selectedFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المرضى</h1>
          <p className="text-gray-500 mt-1">عرض وإدارة سجلات ملفات المرضى {filteredPatients.length} مريض</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <span>+ إضافة مريض</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="بحث باسم المريض أو رقم الهاتف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === 'all' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            الكل
          </button>
          <button
            onClick={() => setSelectedFilter('active')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === 'active' ? 'bg-green-50 text-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            جاري العلاج
          </button>
          <button
            onClick={() => setSelectedFilter('new')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === 'new' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            مرضى جدد
          </button>
        </div>
      </div>

      {/* Patinets List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">المريض</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">التشخيص</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">آخر زيارة</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">الحالة</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">اتصال</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <Avatar name={patient.name} src={patient.image} size="sm" />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{patient.name}</p>
                        <p className="text-xs text-gray-500">{patient.gender}, {patient.age} سنة</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700">{patient.diagnosis}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {patient.lastVisit}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${patient.status === 'active' ? 'bg-green-50 text-green-600' :
                      patient.status === 'new' ? 'bg-blue-50 text-blue-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                      {patient.status === 'active' ? 'جاري العلاج' :
                        patient.status === 'new' ? 'مريض جديد' : 'منقطع'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end gap-2">
                      <button className="text-sm text-primary-600 font-medium hover:underline">المعلومات</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPatients.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            لا توجد نتائج مطابقة للبحث
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorPatients

