import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Send, Sparkles, AlertCircle, User, Bot, Home, Users, MessageCircle, Settings } from 'lucide-react'

const AIAssistant = () => {
    const [searchParams] = useSearchParams()
    const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
        { text: 'مرحباً! أنا المساعد الطبي الذكي. كيف يمكنني مساعدتك اليوم؟', isUser: false }
    ])
    const [input, setInput] = useState('')

    const quickActions = [
        { label: 'الإسعافات الأولية للحروق', query: 'ما هي الإسعافات الأولية للحروق؟' },
        { label: 'نظام غذائي لمرضى الضغط', query: 'ما هو النظام الغذائي المناسب لمرضى ضغط الدم المرتفع؟' },
        { label: 'أعراض نقص فيتامين د', query: 'ما هي أعراض نقص فيتامين د؟' },
        { label: 'علاج الصداع النصفي', query: 'كيف أتعامل مع الصداع النصفي؟' }
    ]

    const quickSymptoms = [
        'صداع',
        'حمى',
        'ألم في المعدة',
        'سعال',
        'دوخة',
        'ألم في الصدر'
    ]

    const handleSend = (message?: string) => {
        const messageToSend = message || input
        if (!messageToSend.trim()) return

        setMessages([...messages, { text: messageToSend, isUser: true }])
        setInput('')

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                text: 'شكراً لمشاركة أعراضك. بناءً على ما ذكرت، أنصحك باستشارة طبيب متخصص في الباطنة. هل تريد أن أساعدك في حجز موعد؟',
                isUser: false
            }])
        }, 1000)
    }

    const handleQuickAction = (query: string) => {
        handleSend(query)
    }

    const handleQuickSymptom = (symptom: string) => {
        setInput(symptom)
    }

    // Auto-send symptom from URL parameter
    useEffect(() => {
        const symptom = searchParams.get('symptom')
        if (symptom) {
            handleSend(symptom)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold gradient-text">المساعد الطبي الذكي</h1>
                    </div>
                    <Link to="/" className="btn-secondary px-4 py-2 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        <span>الرئيسية</span>
                    </Link>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                <div className="grid md:grid-cols-4 gap-6">
                    {/* Sidebar */}
                    <div className="md:col-span-1">
                        <div className="card">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-primary-600" />
                                القائمة
                            </h3>
                            <nav className="space-y-2">
                                <div className="sidebar-link active">
                                    <Bot className="w-5 h-5" />
                                    <span>المساعد الذكي</span>
                                </div>
                                <Link to="/patient/search" className="sidebar-link">
                                    <Users className="w-5 h-5" />
                                    <span>الأطباء</span>
                                </Link>
                                <Link to="/patient/settings" className="sidebar-link">
                                    <Settings className="w-5 h-5" />
                                    <span>الإعدادات</span>
                                </Link>
                            </nav>
                        </div>

                        {/* Disclaimer */}
                        <div className="card mt-4 bg-amber-50 border-amber-200">
                            <div className="flex items-start gap-2">
                                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-amber-900 mb-1">تنبيه مهم</h4>
                                    <p className="text-xs text-amber-800 leading-relaxed">
                                        هذا المساعد الذكي يقدم توجيهات أولية فقط ولا يغني عن استشارة الطبيب المختص.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div className="md:col-span-3">
                        <div className="card h-[calc(100vh-200px)] flex flex-col">
                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                                {messages.map((message, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-3 ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${message.isUser
                                            ? 'bg-gradient-to-br from-primary-500 to-primary-700'
                                            : 'bg-gradient-to-br from-violet-500 to-violet-700'
                                            }`}>
                                            {message.isUser ? (
                                                <User className="w-5 h-5 text-white" />
                                            ) : (
                                                <Bot className="w-5 h-5 text-white" />
                                            )}
                                        </div>
                                        <div
                                            className={`max-w-xl rounded-2xl px-4 py-3 ${message.isUser
                                                ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                                                : 'bg-gray-100 text-gray-900'
                                                }`}
                                        >
                                            <p className="text-sm leading-relaxed">{message.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Quick Actions */}
                            <div className="mb-4 pb-4 border-b border-gray-200">
                                <p className="text-sm font-semibold text-gray-700 mb-3">مواضيع مقترحة:</p>
                                <div className="grid grid-cols-1 gap-2">
                                    {quickActions.map((action, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleQuickAction(action.query)}
                                            className="px-4 py-3 bg-gradient-to-r from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200 text-primary-700 rounded-xl text-sm font-medium text-right transition-all duration-200 hover:shadow-md border border-primary-200"
                                        >
                                            {action.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Symptoms */}
                            <div className="mb-4">
                                <p className="text-sm text-gray-600 mb-2">أعراض شائعة:</p>
                                <div className="flex flex-wrap gap-2">
                                    {quickSymptoms.map((symptom, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleQuickSymptom(symptom)}
                                            className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm hover:bg-primary-100 transition-colors"
                                        >
                                            {symptom}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Input */}
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="اكتب أعراضك هنا..."
                                    className="flex-1 input-field"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    className="btn-primary px-6 flex items-center gap-2"
                                >
                                    <Send className="w-5 h-5" />
                                    <span>إرسال</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AIAssistant
