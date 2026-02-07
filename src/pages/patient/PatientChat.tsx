import { useState } from 'react'
import { Send, Phone, Video, MoreVertical, Search, Paperclip, Mic, Image as ImageIcon } from 'lucide-react'

const PatientChat = () => {
    const [selectedChat, setSelectedChat] = useState<number | null>(1)
    const [message, setMessage] = useState('')

    const chats = [
        {
            id: 1,
            doctor: 'د. سارة علي',
            specialty: 'طبيب عام',
            avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
            lastMessage: 'تمام، سأراك في الموعد المحدد',
            time: '10:30 ص',
            unread: 2,
            online: true
        },
        {
            id: 2,
            doctor: 'د. محمد أحمد',
            specialty: 'أخصائي قلب',
            avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
            lastMessage: 'نتائج التحاليل ممتازة، لا تقلق',
            time: 'أمس',
            unread: 0,
            online: false
        },
        {
            id: 3,
            doctor: 'د. فاطمة خالد',
            specialty: 'عيون',
            avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
            lastMessage: 'يرجى الالتزام بالقطرات الموصوفة',
            time: 'الثلاثاء',
            unread: 0,
            online: true
        }
    ]

    const messages = [
        { id: 1, text: 'مرحباً دكتورة، عندي استفسار بخصوص الدواء', sender: 'me', time: '10:15 ص' },
        { id: 2, text: 'أهلاً بك، تفضل أنا معك', sender: 'doctor', time: '10:20 ص' },
        { id: 3, text: 'هل يجب أخذه قبل الأكل أم بعده؟', sender: 'me', time: '10:22 ص' },
        { id: 4, text: 'يفضل أخذه بعد الأكل لتجنب أي مشاكل في المعدة', sender: 'doctor', time: '10:25 ص' },
        { id: 5, text: 'تمام، سأراك في الموعد المحدد', sender: 'doctor', time: '10:30 ص' },
    ]

    return (
        <div className="h-[calc(100vh-2rem)] flex gap-6 animate-fade-in relative">
            {/* Chat List Sidebar */}
            <div className={`w-full md:w-80 lg:w-96 bg-white rounded-2xl shadow-soft border border-gray-100 flex flex-col ${selectedChat ? 'hidden md:flex' : 'flex'
                }`}>
                <div className="p-4 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">الرسائل</h2>
                    <div className="relative">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="بحث في المحادثات..."
                            className="w-full pl-4 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {chats.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => setSelectedChat(chat.id)}
                            className={`p-3 rounded-xl cursor-pointer transition-all duration-200 flex gap-3 ${selectedChat === chat.id
                                    ? 'bg-primary-50 border border-primary-100'
                                    : 'hover:bg-gray-50 border border-transparent'
                                }`}
                        >
                            <div className="relative">
                                <img src={chat.avatar} alt={chat.doctor} className="w-12 h-12 rounded-full object-cover" />
                                {chat.online && (
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className={`font-semibold text-sm truncate ${selectedChat === chat.id ? 'text-primary-900' : 'text-gray-900'}`}>
                                        {chat.doctor}
                                    </h3>
                                    <span className="text-xs text-gray-500 whitespace-nowrap">{chat.time}</span>
                                </div>
                                <p className={`text-xs truncate ${selectedChat === chat.id ? 'text-primary-600 font-medium' : 'text-gray-500'}`}>
                                    {chat.lastMessage}
                                </p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="flex items-center">
                                    <span className="w-5 h-5 bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                        {chat.unread}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`flex-1 bg-white rounded-2xl shadow-soft border border-gray-100 flex-col overflow-hidden ${selectedChat ? 'flex' : 'hidden md:flex'
                }`}>
                {selectedChat ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedChat(null)}
                                    className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
                                >
                                    <Search className="w-5 h-5 text-gray-600 transform rotate-90" />
                                </button>
                                <div className="relative">
                                    <img
                                        src={chats.find(c => c.id === selectedChat)?.avatar}
                                        alt="Doctor"
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm md:text-base">
                                        {chats.find(c => c.id === selectedChat)?.doctor}
                                    </h3>
                                    <p className="text-xs text-green-600 font-medium">متصل الآن</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-primary-50 text-primary-600 rounded-lg transition-colors bg-gray-50">
                                    <Phone className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-primary-50 text-primary-600 rounded-lg transition-colors bg-gray-50">
                                    <Video className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                            <div className="flex justify-center my-4">
                                <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full">اليوم</span>
                            </div>
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[75%] md:max-w-[60%] rounded-2xl px-4 py-3 shadow-sm ${msg.sender === 'me'
                                                ? 'bg-primary-600 text-white rounded-tl-none'
                                                : 'bg-white text-gray-800 rounded-tr-none border border-gray-100'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed">{msg.text}</p>
                                        <p className={`text-[10px] mt-1 ${msg.sender === 'me' ? 'text-primary-100' : 'text-gray-400'
                                            }`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:border-primary-300 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                                <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <input
                                    type="text"
                                    placeholder="اكتب رسالتك هنا..."
                                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-700 placeholder-gray-400"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                                <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                                    <ImageIcon className="w-5 h-5" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                                    <Mic className="w-5 h-5" />
                                </button>
                                <button className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg transform active:scale-95 duration-200">
                                    <Send className="w-4 h-4 ml-0.5" />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gray-50/50">
                        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                            <Send className="w-10 h-10 text-primary-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">اختر محادثة للبدء</h3>
                        <p className="text-gray-500 max-w-sm">
                            يمكنك التواصل مع أطبائك مباشرة من هنا، طرح الأسئلة، ومتابعة حالتك الصحية.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PatientChat
