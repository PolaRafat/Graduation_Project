import { Star, MapPin, Calendar, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

const PatientFavorites = () => {
    const favoriteDoctors = [
        {
            id: 1,
            name: 'د. أحمد محمود',
            specialty: 'طبيب باطنية',
            rating: 4.9,
            reviews: 245,
            location: 'الرياض',
            experience: '15 سنة خبرة',
            image: 'AM'
        },
        {
            id: 2,
            name: 'د. سارة علي',
            specialty: 'طبيبة أسنان',
            rating: 4.8,
            reviews: 189,
            location: 'جدة',
            experience: '10 سنوات خبرة',
            image: 'SA'
        },
        {
            id: 3,
            name: 'د. محمد حسن',
            specialty: 'طبيب عيون',
            rating: 4.7,
            reviews: 156,
            location: 'الدمام',
            experience: '12 سنة خبرة',
            image: 'MH'
        },
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-bold text-gray-900 mb-2">المفضلة</h1>
                <p className="text-gray-600">الأطباء والخدمات المفضلة لديك</p>
            </motion.div>

            {/* Favorites Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteDoctors.map((doctor, index) => (
                    <motion.div
                        key={doctor.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 relative group"
                    >
                        {/* Favorite Star */}
                        <button className="absolute top-4 left-4 w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-200 transition-colors duration-200">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        </button>

                        {/* Doctor Avatar */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
                                {doctor.image}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                            <p className="text-sm text-gray-600 mb-3">{doctor.specialty}</p>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm font-semibold text-gray-700">{doctor.rating}</span>
                                <span className="text-sm text-gray-500">({doctor.reviews} تقييم)</span>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-gray-700">
                                <MapPin className="w-4 h-4 text-primary-600" />
                                <span className="text-sm">{doctor.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                                <Calendar className="w-4 h-4 text-primary-600" />
                                <span className="text-sm">{doctor.experience}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button className="flex-1 btn-primary flex items-center justify-center gap-2 py-2">
                                <Calendar className="w-4 h-4" />
                                حجز موعد
                            </button>
                            <button className="btn-secondary py-2 px-4">
                                <MessageSquare className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default PatientFavorites
