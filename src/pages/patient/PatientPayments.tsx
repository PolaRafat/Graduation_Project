import { Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft, Plus, CreditCard, History } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const PatientPayments = () => {
  const transactions = [
    { id: 1, type: 'deposit', amount: 1000, date: '2026-01-10', description: 'شحن رصيد', status: 'completed' },
    { id: 2, type: 'payment', amount: 400, date: '2026-01-08', description: 'استشارة طبية - د. سارة', status: 'completed' },
    { id: 3, type: 'payment', amount: 300, date: '2026-01-05', description: 'استشارة طبية - د. محمد', status: 'completed' },
    { id: 4, type: 'deposit', amount: 2000, date: '2026-01-01', description: 'شحن رصيد', status: 'completed' },
    { id: 5, type: 'payment', amount: 600, date: '2025-12-28', description: 'استشارة طبية - د. فاطمة', status: 'completed' },
  ]

  const chartData = [
    { name: 'يناير', income: 800, expense: 400 },
    { name: 'فبراير', income: 600, expense: 250 },
    { name: 'مارس', income: 400, expense: 1800 },
    { name: 'أبريل', income: 550, expense: 700 },
    { name: 'مايو', income: 350, expense: 900 },
    { name: 'يونيو', income: 450, expense: 750 },
  ]

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">المحفظة والمدفوعات</h1>
          <p className="text-gray-600">إدارة رصيدك وعمليات الدفع</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          <span>شحن الرصيد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Balance Card */}
        <div className="card-gradient md:col-span-2 text-white bg-gradient-to-br from-primary-600 to-primary-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-primary-100 text-sm">الرصيد الحالي</p>
              <h2 className="text-4xl font-bold">5,000 ج.م</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1 text-green-300">
                <ArrowDownLeft className="w-4 h-4" />
                <span className="text-xs font-medium">الواردات (هذا الشهر)</span>
              </div>
              <p className="text-xl font-bold">+1,000 ج.م</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1 text-red-300">
                <ArrowUpRight className="w-4 h-4" />
                <span className="text-xs font-medium">المصروفات (هذا الشهر)</span>
              </div>
              <p className="text-xl font-bold">-700 ج.م</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-gradient flex flex-col justify-center">
          <h3 className="font-bold text-gray-900 mb-4">بطاقات الدفع المحفوظة</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">Visa ending in 4242</p>
                <p className="text-xs text-gray-500">Expires 12/24</p>
              </div>
            </div>
            <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-primary-500 hover:text-primary-600 transition-colors text-sm font-medium flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              إضافة بطاقة جديدة
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction History Chart */}
        <div className="lg:col-span-2 card-gradient">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            تحليل المصروفات
          </h3>
          <div className="h-[300px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" name="الدخل" />
                <Area type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" name="المصروفات" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions List */}
        <div className="card-gradient">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <History className="w-5 h-5 text-primary-600" />
            آخر المعاملات
          </h3>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.type === 'deposit' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                    {transaction.type === 'deposit' ? (
                      <ArrowDownLeft className={`w-5 h-5 ${transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`} />
                    ) : (
                      <ArrowUpRight className={`w-5 h-5 ${transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`} />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{transaction.description}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-sm ${transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                  }`}>
                  {transaction.type === 'deposit' ? '+' : '-'}{transaction.amount}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-primary-600 font-medium hover:bg-primary-50 rounded-lg transition-colors">
            عرض كل المعاملات
          </button>
        </div>
      </div>
    </div>
  )
}

export default PatientPayments
