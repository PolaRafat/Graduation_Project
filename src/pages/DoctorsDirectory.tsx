import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, DollarSign, Star, Heart, Home, Filter, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, hoverLift } from '../utils/animations'
import Avatar from '../components/Avatar'

const DoctorsDirectory = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedSpecialty, setSelectedSpecialty] = useState('all')
    const [selectedProvince, setSelectedProvince] = useState('all')
    const [maxPrice, setMaxPrice] = useState<number>(10000)
    const [minRating, setMinRating] = useState<number>(0)

    const specialties = [
        'all',
        'طب القلب',
        'طب الأطفال',
        'طب الأسنان',
        'طب العيون',
        'الأنف والأذن',
        'العظام والمفاصل',
        'الأمراض الجلدية',
        'طب الأعصاب'
    ]

    const mockDoctors = [
        {
            id: 1,
            name: 'د. أحمد محمد',
            specialty: 'طب القلب',
            rating: 4.9,
            reviews: 156,
            price: 500,
            province: 'القاهرة',
            available: true,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300'
        },
        {
            id: 2,
            name: 'د. فاطمة الزهراء',
            specialty: 'طب الأطفال',
            rating: 4.8,
            reviews: 203,
            price: 350,
            province: 'الإسكندرية',
            available: true,
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300'
        },
        {
            id: 3,
            name: 'د. محمد الأمين',
            specialty: 'طب الأسنان',
            rating: 4.7,
            reviews: 89,
            price: 400,
            province: 'الجيزة',
            available: false,
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300'
        },
        {
            id: 4,
            name: 'د. سارة علي',
            specialty: 'طب العيون',
            rating: 4.5,
            reviews: 65,
            price: 600,
            province: 'المنصورة',
            available: true,
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300'
        },
        {
            id: 5,
            name: 'د. كريم يوسف',
            specialty: 'العظام والمفاصل',
            rating: 4.2,
            reviews: 42,
            price: 750,
            province: 'القاهرة',
            available: true,
            image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300'
        },
        {
            id: 6,
            name: 'د. ليلى حسن',
            specialty: 'الأمراض الجلدية',
            rating: 4.9,
            reviews: 312,
            price: 550,
            province: 'طنطا',
            available: true,
            image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300&h=300'
        }
    ]

    const filteredDoctors = useMemo(() => {
        return mockDoctors.filter(doctor => {
            const matchesSearch = doctor.name.includes(searchTerm) || doctor.specialty.includes(searchTerm)
            const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty
            const matchesProvince = selectedProvince === 'all' || doctor.province === selectedProvince
            const matchesPrice = doctor.price <= maxPrice
            const matchesRating = doctor.rating >= minRating

            return matchesSearch && matchesSpecialty && matchesProvince && matchesPrice && matchesRating
        })
    }, [searchTerm, selectedSpecialty, selectedProvince, maxPrice, minRating])

    const resetFilters = () => {
        setSearchTerm('')
        setSelectedSpecialty('all')
        setSelectedProvince('all')
        setMaxPrice(2000)
        setMinRating(0)
    }

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <header className="glass-effect sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold gradient-text">دليل الأطباء</h1>
                    </div>
                    <Link to="/" className="btn-secondary px-4 py-2 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        <span>الرئيسية</span>
                    </Link>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Filters Sidebar */}
                    <div className="lg:w-1/4">
                        <div className="card sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <Filter className="w-5 h-5 text-primary-600" />
                                    تصفية النتائج
                                </h3>
                                <button onClick={resetFilters} className="text-sm text-gray-500 hover:text-primary-600 flex items-center gap-1 transition-colors">
                                    <RefreshCw className="w-4 h-4" />
                                    إعادة تعيين
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Search */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">بحث (الاسم أو التخصص)</label>
                                    <div className="relative">
                                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="ابحث هنا..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="input-field pr-10 py-2.5 text-sm"
                                        />
                                    </div>
                                </div>

                                {/* Specialty Filter */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">التخصص</label>
                                    <select
                                        value={selectedSpecialty}
                                        onChange={(e) => setSelectedSpecialty(e.target.value)}
                                        className="input-field py-2.5 text-sm"
                                    >
                                        {specialties.map((specialty) => (
                                            <option key={specialty} value={specialty}>
                                                {specialty === 'all' ? 'كل التخصصات' : specialty}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Province Filter */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">المحافظة</label>
                                    <div className="relative">
                                        <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <select
                                            value={selectedProvince}
                                            onChange={(e) => setSelectedProvince(e.target.value)}
                                            className="input-field pr-10 py-2.5 text-sm"
                                        >
                                            <option value="all">كل المحافظات</option>
                                            <option value="القاهرة">القاهرة</option>
                                            <option value="الإسكندرية">الإسكندرية</option>
                                            <option value="الجيزة">الجيزة</option>
                                            <option value="القليوبية">القليوبية</option>
                                            <option value="الدقهلية">الدقهلية</option>
                                            <option value="الشرقية">الشرقية</option>
                                            <option value="المنوفية">المنوفية</option>
                                            <option value="الغربية">الغربية</option>
                                            <option value="المنيا">المنيا</option>
                                            <option value="البحيرة">البحيرة</option>
                                            <option value="كفر الشيخ">كفر الشيخ</option>
                                            <option value="الفيوم">الفيوم</option>
                                            <option value="قنا">قنا</option>
                                            <option value="أسيوط">أسيوط</option>
                                            <option value="سوهاج">سوهاج</option>
                                            <option value="بني سويف">بني سويف</option>
                                            <option value="بورسعيد">بورسعيد</option>
                                            <option value="دمياط">دمياط</option>
                                            <option value="الإسماعيلية">الإسماعيلية</option>
                                            <option value="السويس">السويس</option>
                                            <option value="الأقصر">الأقصر</option>
                                            <option value="أسوان">أسوان</option>
                                            <option value="البحر الأحمر">البحر الأحمر</option>
                                            <option value="الوادي الجديد">الوادي الجديد</option>
                                            <option value="مطروح">مطروح</option>
                                            <option value="شمال سيناء">شمال سيناء</option>
                                            <option value="جنوب سيناء">جنوب سيناء</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Price Filter */}
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-semibold text-gray-700">السعر الأقصى</label>
                                        <span className="text-sm font-bold text-primary-600">{maxPrice} ج.م</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="100"
                                        max="2000"
                                        step="50"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                                        <span>100 ج.م</span>
                                        <span>2000 ج.م</span>
                                    </div>
                                </div>

                                {/* Rating Filter */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">التقييم الأدنى</label>
                                    <div className="flex flex-col gap-2">
                                        {[4.5, 4, 3, 0].map((rating) => (
                                            <label key={rating} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="rating"
                                                    checked={minRating === rating}
                                                    onChange={() => setMinRating(rating)}
                                                    className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                                                />
                                                <div className="flex items-center">
                                                    {rating === 0 ? (
                                                        <span className="text-sm text-gray-600">الكل</span>
                                                    ) : (
                                                        <>
                                                            <div className="flex text-yellow-400">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`}
                                                                    />
                                                                ))}
                                                            </div>
                                                            <span className="text-sm text-gray-600 mr-2">أو أكثر</span>
                                                        </>
                                                    )}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    // ... in the return block
                    {/* Results Area */}
                    <div className="lg:w-3/4">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-800">
                                نتائج البحث ({filteredDoctors.length} طبيب)
                            </h2>
                        </div>

                        {filteredDoctors.length > 0 ? (
                            <motion.div
                                variants={staggerContainer}
                                initial="hidden"
                                animate="visible"
                                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                {filteredDoctors.map((doctor) => (
                                    <motion.div
                                        key={doctor.id}
                                        variants={fadeInUp}
                                        whileHover="hover"
                                        className="card group hover:shadow-xl transition-all duration-300"
                                    >
                                        <motion.div variants={hoverLift}>
                                            {/* Doctor Image */}
                                            <div className="relative mb-4">
                                                <div className="w-24 h-24 mx-auto">
                                                    <Avatar
                                                        name={doctor.name}
                                                        src={doctor.image}
                                                        size="full"
                                                        className="w-full h-full shadow-md border-2 border-white ring-2 ring-primary-50"
                                                    />
                                                </div>
                                                {doctor.available && (
                                                    <div className="absolute top-0 right-1/2 translate-x-10 bg-green-500 text-white text-xs px-2 py-1 rounded-full shadow-sm border border-white">
                                                        متاح
                                                    </div>
                                                )}
                                            </div>

                                            {/* Doctor Info */}
                                            <div className="text-center mb-4">
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                                                <p className="text-sm text-gray-600 mb-2">{doctor.specialty}</p>

                                                {/* Rating */}
                                                <div className="flex items-center justify-center gap-2 mb-2">
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                        <span className="font-semibold text-gray-900">{doctor.rating}</span>
                                                    </div>
                                                    <span className="text-sm text-gray-500">({doctor.reviews} تقييم)</span>
                                                </div>

                                                {/* Location */}
                                                <div className="flex items-center justify-center gap-1 text-sm text-gray-600 mb-3">
                                                    <MapPin className="w-4 h-4" />
                                                    <span>{doctor.province}</span>
                                                </div>

                                                {/* Price */}
                                                <div className="flex items-center justify-center gap-1 text-primary-600 font-bold bg-primary-50 py-1 px-3 rounded-full mx-auto w-fit">
                                                    <DollarSign className="w-4 h-4" />
                                                    <span>{doctor.price} ج.م</span>
                                                </div>
                                            </div>

                                            {/* Action Button */}
                                            <Link
                                                to={`/doctors/${doctor.id}`}
                                                className="btn-primary w-full text-center group-hover:bg-primary-700 transition-colors block"
                                            >
                                                حجز موعد
                                            </Link>
                                        </motion.div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <div className="text-center py-12 bg-white rounded-3xl shadow-sm border border-gray-100">
                                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Search className="w-10 h-10 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3>
                                <p className="text-gray-500 mb-6">جرب تغيير معايير البحث أو تصفية النتائج</p>
                                <button onClick={resetFilters} className="btn-secondary">
                                    مسح كل التصفيات
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DoctorsDirectory
