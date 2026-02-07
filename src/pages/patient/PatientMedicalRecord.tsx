import { FileText, Activity, AlertTriangle, Pill, Download, Calendar, Search, Filter } from 'lucide-react'

const PatientMedicalRecord = () => {
  const medicalProfile = {
    bloodType: 'A+',
    height: '175 cm',
    weight: '70 kg',
    allergies: ['البنسلين', 'المكسرات'],
    chronicDiseases: ['السكري - النوع الثاني'],
  }

  const consultations = [
    { id: 1, date: '2026-01-15', doctor: 'د. سارة علي', specialty: 'طبيب عام', diagnosis: 'التهاب الحلق', prescription: 'أوجمنتين 1جم، بروفين 400', actions: ['عرض', 'تحميل'] },
    { id: 2, date: '2025-12-28', doctor: 'د. محمد أحمد', specialty: 'أخصائي قلب', diagnosis: 'ارتفاع ضغط الدم', prescription: 'كونكور 5ملجم', actions: ['عرض', 'تحميل'] },
    { id: 3, date: '2025-11-10', doctor: 'د. فاطمة خالد', specialty: 'عيون', diagnosis: 'جفاف العين', prescription: 'قطرة سيستين', actions: ['عرض', 'تحميل'] },
  ]

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">السجل الطبي</h1>
            <p className="text-gray-600">ملخص حالتك الصحية وتاريخ الاستشارات</p>
          </div>
          <button className="btn-outline flex items-center gap-2">
            <Download className="w-5 h-5" />
            <span>تحميل السجل الكامل</span>
          </button>
        </div>
      </div>

      {/* Medical Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card-gradient bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-red-900">فصيلة الدم</h3>
            <Activity className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-4xl font-bold text-red-700">{medicalProfile.bloodType}</p>
        </div>

        <div className="card-gradient bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-blue-900">المؤشرات الحيوية</h3>
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-blue-800">الطول: <span className="font-bold">{medicalProfile.height}</span></p>
            <p className="text-sm text-blue-800">الوزن: <span className="font-bold">{medicalProfile.weight}</span></p>
          </div>
        </div>

        <div className="card-gradient bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-yellow-900">الحساسية</h3>
            <AlertTriangle className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="flex flex-wrap gap-2">
            {medicalProfile.allergies.map((allergy, index) => (
              <span key={index} className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded-lg text-xs font-semibold">
                {allergy}
              </span>
            ))}
          </div>
        </div>

        <div className="card-gradient bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-purple-900">الأمراض المزمنة</h3>
            <Pill className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex flex-wrap gap-2">
            {medicalProfile.chronicDiseases.map((disease, index) => (
              <span key={index} className="bg-purple-200 text-purple-800 px-2 py-1 rounded-lg text-xs font-semibold">
                {disease}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* History and Records */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 card-gradient">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary-600" />
              سجل الاستشارات الطبية
            </h2>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="بحث..."
                  className="pl-4 pr-10 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 w-64"
                />
              </div>
              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">التاريخ</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">الطبيب</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">التخصص</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">التشخيص</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">الدواء الموصوف</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-600">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {consultations.map((consultation) => (
                  <tr key={consultation.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-gray-900">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {consultation.date}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-primary-700">{consultation.doctor}</td>
                    <td className="py-4 px-4 text-gray-600">{consultation.specialty}</td>
                    <td className="py-4 px-4 text-gray-900">{consultation.diagnosis}</td>
                    <td className="py-4 px-4">
                      <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium border border-green-100">
                        {consultation.prescription}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                        عرض التفاصيل
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientMedicalRecord
