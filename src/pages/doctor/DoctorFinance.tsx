import { Wallet, TrendingUp, TrendingDown, DollarSign, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const DoctorFinance = () => {
  const transactions = [
    { id: 1, type: 'income', title: 'استشارة فيديو - كريم محمود', date: '1 فبراير 2026', amount: 150, status: 'completed' },
    { id: 2, type: 'income', title: 'زيارة عيادة - سارة علي', date: '1 فبراير 2026', amount: 200, status: 'completed' },
    { id: 3, type: 'withdrawal', title: 'تحويل بنكي', date: '30 يناير 2026', amount: 1500, status: 'processing' },
  ]

  const chartData = [
    { name: 'يناير', amount: 4500 },
    { name: 'فبراير', amount: 5200 },
    { name: 'مارس', amount: 4800 },
    { name: 'أبريل', amount: 6100 },
    { name: 'مايو', amount: 5500 },
    { name: 'يونيو', amount: 6700 },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">المحفظة والأرباح</h1>
          <p className="text-gray-500 mt-1">متابعة الأرباح والمعاملات المالية</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download className="w-5 h-5" />
          <span>سحب الأرصدة</span>
        </button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg shadow-primary-500/30">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <span className="bg-green-400/20 text-green-100 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +15%
            </span>
          </div>
          <p className="text-primary-100 font-medium mb-1">الرصيد الحالي</p>
          <h3 className="text-3xl font-bold">₪ 3,450.00</h3>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-500 font-medium mb-1">إجمالي الأرباح</p>
          <h3 className="text-3xl font-bold text-gray-900">₪ 45,230</h3>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-500 font-medium mb-1">استشارات هذا الشهر</p>
          <h3 className="text-3xl font-bold text-gray-900">128</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Earnings Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">تحليل الأرباح الشهرية</h3>
          <div className="h-[300px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="amount" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorAmount)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">آخر المعاملات</h3>
          <div className="space-y-4">
            {transactions.map(transaction => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${transaction.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {transaction.type === 'income' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{transaction.title}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                    {transaction.type === 'income' ? '+' : '-'} ₪{transaction.amount}
                  </p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${transaction.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                    {transaction.status === 'completed' ? 'ناجحة' : 'قيد المعالجة'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-primary-600 font-bold hover:bg-primary-50 rounded-lg transition-colors">
            عرض كل المعاملات
          </button>
        </div>
      </div>
    </div>
  )
}

export default DoctorFinance

