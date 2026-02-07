import { motion } from 'framer-motion'
import { Star, Clock, Eye, Activity, Bone, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar'

const doctors = [
    {
        id: 1,
        name: 'د. أحمد محمد',
        specialty: 'طب القلب',
        icon: Activity,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
        availability: 'متاح للحجز اليوم'
    },
    {
        id: 2,
        name: 'د. فاطمة الزهراء',
        specialty: 'طب الأطفال',
        icon: Activity,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
        availability: 'متاح للحجز اليوم'
    },
    {
        id: 3,
        name: 'د. محمد الأمين',
        specialty: 'طب الأسنان',
        icon: Bone,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
        availability: 'متاح للحجز اليوم'
    },
    {
        id: 4,
        name: 'د. سارة علي',
        specialty: 'طب العيون',
        icon: Eye,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
        availability: 'متاح للحجز اليوم'
    }
]

const FeaturedDoctors = () => {
    return (
        <section className="py-16 bg-blue-50/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold text-gray-900 mb-4"
                    >
                        أطباؤنا المميزون
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        className="h-1 w-24 bg-primary-600 mx-auto rounded-full"
                    />
                </div>

                <div className="relative max-w-7xl mx-auto">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {doctors.map((doctor, index) => (
                            <motion.div
                                key={doctor.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group ring-1 ring-gray-100"
                            >
                                {/* Image Container */}
                                <div className="relative mb-4 overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100">
                                    <Avatar
                                        name={doctor.name}
                                        src={doctor.image}
                                        size="full"
                                        rounded="rounded-none"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                                        <span className="font-bold text-gray-800 text-sm">{doctor.rating}</span>
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="text-center space-y-3">
                                    {/* Specialty Badge */}
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                                        <doctor.icon className="w-3 h-3" />
                                        <span>{doctor.specialty}</span>
                                    </div>

                                    {/* Name */}
                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                                        {doctor.name}
                                    </h3>

                                    {/* Availability */}
                                    <div className="flex items-center justify-center gap-1.5 text-gray-500 text-xs">
                                        <Clock className="w-3 h-3" />
                                        <span>{doctor.availability}</span>
                                    </div>

                                    {/* Button */}
                                    <Link to={`/doctors/${doctor.id}`} className="block">
                                        <button className="w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-colors text-sm shadow-lg shadow-primary-500/20">
                                            حجز موعد
                                        </button>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                        <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default FeaturedDoctors
