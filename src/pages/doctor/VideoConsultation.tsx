import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Users, Settings, Smartphone, ArrowLeft } from 'lucide-react'
import Avatar from '../../components/Avatar'


const VideoConsultation = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [isMuted, setIsMuted] = useState(false)
    const [isVideoOff, setIsVideoOff] = useState(false)
    const [currentTime, setCurrentTime] = useState(new Date())
    const [showChat, setShowChat] = useState(false)

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const handleEndCall = () => {
        // In a real app, this would close the connection
        navigate(-1) // Go back
    }

    return (
        <div className="h-screen bg-gray-900 text-white flex flex-col overflow-hidden">
            {/* Header */}
            <header className="h-16 bg-gray-900/50 backdrop-blur-md flex items-center justify-between px-6 border-b border-gray-800 z-10">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </button>
                    <div>
                        <h2 className="font-bold text-lg">استشارة طبية</h2>
                        <div className="flex items-center gap-2 text-xs text-green-400">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span>متصل - {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                        <Settings className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex relative">
                {/* Video Grid */}
                <div className={`flex-1 p-4 flex gap-4 transition-all duration-300 ${showChat ? 'mr-80' : ''}`}>

                    {/* Remote User (Patient) - Large View */}
                    <div className="flex-1 bg-gray-800 rounded-2xl overflow-hidden relative shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000"
                            alt="Patient"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/10 backdrop-blur-md p-1 rounded-full border border-white/20">
                                    <Avatar name="كريم محمود" size="sm" src="https://randomuser.me/api/portraits/men/5.jpg" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white shadow-sm">كريم محمود</h3>
                                    <p className="text-xs text-gray-300">مريض</p>
                                </div>
                            </div>
                            <div className="bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                                <Mic className="w-4 h-4 text-green-400" />
                                <div className="w-px h-3 bg-white/20"></div>
                                <span className="text-xs font-semibold">05:23</span>
                            </div>
                        </div>
                    </div>

                    {/* Local User (Doctor) - Floating PIP */}
                    <div className="absolute top-8 left-8 w-48 aspect-video bg-gray-700 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10">
                        {isVideoOff ? (
                            <div className="w-full h-full flex items-center justify-center bg-gray-800">
                                <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-xl font-bold">D</div>
                            </div>
                        ) : (
                            <img
                                src="https://images.unsplash.com/photo-1622253696017-ca16ff433e21?auto=format&fit=crop&q=80&w=300"
                                alt="You"
                                className="w-full h-full object-cover scale-x-[-1]"
                            />
                        )}
                        <div className="absolute bottom-2 left-2 text-xs font-medium bg-black/50 px-2 py-0.5 rounded-md">
                            أنت
                        </div>
                    </div>
                </div>

                {/* Sidebar (Chat/Infos) */}
                <div className={`fixed right-0 top-16 bottom-24 w-80 bg-gray-900 border-l border-gray-800 transition-transform duration-300 z-20 ${showChat ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="h-full flex flex-col">
                        <div className="p-4 border-b border-gray-800 font-bold">المحادثة</div>
                        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                            <div className="flex flex-col items-start gap-1">
                                <div className="bg-gray-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-sm">
                                    مرحباً دكتور، هل تسمعني بوضوح؟
                                </div>
                                <span className="text-[10px] text-gray-500 mr-2">10:00 ص</span>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <div className="bg-primary-600 p-3 rounded-2xl rounded-tr-none max-w-[85%] text-sm">
                                    أهلاً كريم، نعم الصوت واضح. كيف حالك اليوم؟
                                </div>
                                <span className="text-[10px] text-gray-500 ml-2">10:01 ص</span>
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-800">
                            <input
                                type="text"
                                placeholder="اكتب رسالة..."
                                className="w-full bg-gray-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary-500 placeholder-gray-500"
                            />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer / Controls */}
            <footer className="h-24 bg-gray-900 flex items-center justify-center gap-6 px-6 z-30">
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
                >
                    {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>

                <button
                    onClick={() => setIsVideoOff(!isVideoOff)}
                    className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
                >
                    {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>

                <button
                    onClick={handleEndCall}
                    className="p-5 rounded-full bg-red-600 text-white hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-600/30"
                >
                    <PhoneOff className="w-8 h-8" />
                </button>

                <button
                    onClick={() => setShowChat(!showChat)}
                    className={`p-4 rounded-full transition-all ${showChat ? 'bg-primary-600 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
                >
                    <MessageSquare className="w-6 h-6" />
                </button>

                <button
                    className="p-4 rounded-full bg-gray-800 text-white hover:bg-gray-700 hidden md:block"
                >
                    <Smartphone className="w-6 h-6" />
                </button>
            </footer>
        </div>
    )
}

export default VideoConsultation
