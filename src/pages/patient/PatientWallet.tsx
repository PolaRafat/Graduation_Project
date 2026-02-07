import { Wallet, CreditCard, ArrowUpRight, ArrowDownLeft, Plus, Download } from 'lucide-react'
import { motion } from 'framer-motion'

const PatientWallet = () => {
    const balance = 2450.00

    const transactions = [
        { id: 1, type: 'payment', amount: -150, description: 'دفع استشارة - د. أحمد محمود', date: '2026/01/20', status: 'completed' },
        { id: 2, type: 'refund', amount: +75, description: 'استرجاع مبلغ - إلغاء موعد', date: '2026/01/18', status: 'completed' },
        { id: 3, type: 'payment', amount: -200, description: 'دفع فحوصات طبية', date: '2026/01/15', status: 'completed' },
        { id: 4, type: 'deposit', amount: +500, description: 'إيداع في المحفظة', date: '2026/01/12', status: 'completed' },
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة المحفظة</h1>
                <p className="text-gray-600">إدارة رصيدك والمعاملات المالية</p>
            </motion.div>

            {/* Balance Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white shadow-xl"
            >
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-primary-100 mb-2">الرصيد الحالي</p>
                        <h2 className="text-5xl font-bold">{balance.toFixed(2)} جنيه</h2>
                    </div>
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Wallet className="w-8 h-8" />
                    </div>
                </div>

                <div className="flex gap-3">
                    <button className="flex-1 bg-white text-primary-600 px-6 py-3 rounded-xl font-bold hover:bg-primary-50 transition-all duration-300 flex items-center justify-center gap-2">
                        <Plus className="w-5 h-5" />
                        إضافة رصيد
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-2">
                        <Download className="w-5 h-5" />
                        كشف حساب
                    </button>
                </div>
            </motion.div>

            {/* Payment Methods */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">طرق الدفع</h3>
                    <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        إضافة بطاقة
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between mb-8">
                            <CreditCard className="w-8 h-8" />
                            <span className="text-xs font-medium bg-white/20 px-3 py-1 rounded-lg">الافتراضية</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">رقم البطاقة</p>
                        <p className="text-lg font-bold mb-4">•••• •••• •••• 4532</p>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs text-gray-400 mb-1">تاريخ الانتهاء</p>
                                <p className="font-bold">12/25</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold">VISA</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Transactions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-card border border-gray-100"
            >
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900">المعاملات الأخيرة</h3>
                </div>

                <div className="divide-y divide-gray-100">
                    {transactions.map((transaction) => (
                        <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${transaction.type === 'payment' ? 'bg-red-100' : 'bg-green-100'
                                        }`}>
                                        {transaction.type === 'payment' ? (
                                            <ArrowUpRight className={`w-6 h-6 ${transaction.type === 'payment' ? 'text-red-600' : 'text-green-600'}`} />
                                        ) : (
                                            <ArrowDownLeft className="w-6 h-6 text-green-600" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 mb-1">{transaction.description}</p>
                                        <p className="text-sm text-gray-500">{transaction.date}</p>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <p className={`text-xl font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {transaction.amount > 0 ? '+' : ''}{transaction.amount} جنيه
                                    </p>
                                    <p className="text-sm text-gray-500">مكتمل</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}

export default PatientWallet
