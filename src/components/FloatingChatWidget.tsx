import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const FloatingChatWidget = () => {
    return (
        <Link to="/ai-assistant">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.5 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-6 left-6 z-40 group"
            >
                {/* Pulsing Ring */}
                <div className="absolute inset-0 bg-primary-500 rounded-full animate-ping opacity-20"></div>

                {/* Main Button */}
                <div className="relative w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:shadow-glow transition-all duration-300">
                    <MessageCircle className="w-7 h-7 text-white" />
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                        المساعد الطبي الذكي
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1">
                            <div className="border-4 border-transparent border-t-gray-900"></div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    )
}

export default FloatingChatWidget
