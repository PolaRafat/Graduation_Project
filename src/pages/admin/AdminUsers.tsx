import { useState } from 'react'
import { Search, Filter, Download } from 'lucide-react'

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const mockUsers = [
    { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', role: 'patient', status: 'active' },
    { id: 2, name: 'د. سارة علي', email: 'sara@example.com', role: 'doctor', status: 'active' },
    { id: 3, name: 'محمد خالد', email: 'mohamed@example.com', role: 'patient', status: 'inactive' },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">إدارة المستخدمين</h1>
        <button className="btn-primary flex items-center gap-2">
          <Download className="w-4 h-4" />
          تصدير البيانات
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث عن مستخدم..."
              className="input-field pr-10"
            />
          </div>
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="w-4 h-4" />
            تصفية
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-right p-4">الاسم</th>
              <th className="text-right p-4">البريد الإلكتروني</th>
              <th className="text-right p-4">الدور</th>
              <th className="text-right p-4">الحالة</th>
              <th className="text-right p-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                    {user.role === 'patient' ? 'مريض' : user.role === 'doctor' ? 'طبيب' : 'مسؤول'}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    user.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status === 'active' ? 'نشط' : 'غير نشط'}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-primary-600 hover:underline">عرض التفاصيل</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUsers

