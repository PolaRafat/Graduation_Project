import { useState, useMemo } from 'react'
import { Search, Star, MapPin, Clock, Filter, Sparkles, CheckCircle2, Video, Phone, RefreshCw } from 'lucide-react'

const PatientSearch = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [maxPrice, setMaxPrice] = useState<number>(10000)
  const [minRating, setMinRating] = useState<number>(0)

  const specialties = [
    { id: 'all', name: 'جميع التخصصات' },
    { id: 'general', name: 'طب عام' },
    { id: 'cardiology', name: 'أمراض القلب' },
    { id: 'pediatrics', name: 'طب الأطفال' },
    { id: 'dermatology', name: 'الأمراض الجلدية' },
  ]

  const mockDoctors = [
    {
      id: 1,
      name: 'د. سارة علي',
      specialty: 'طب عام',
      specialtyId: 'general',
      rating: 4.8,
      reviews: 234,
      price: 1500,
      available: true,
      location: 'الرياض',
      experience: '10 سنوات',
      avatar: 'SA',
      nextAvailable: 'متاح الآن'
    },
    {
      id: 2,
      name: 'د. محمد أحمد',
      specialty: 'أمراض القلب',
      specialtyId: 'cardiology',
      rating: 4.9,
      reviews: 456,
      price: 2500,
      available: true,
      location: 'جدة',
      experience: '15 سنة',
      avatar: 'MA',
      nextAvailable: 'بعد ساعتين'
    },
    {
      id: 3,
      name: 'د. فاطمة خالد',
      specialty: 'طب الأطفال',
      specialtyId: 'pediatrics',
      rating: 4.7,
      reviews: 189,
      price: 1800,
      available: false,
      location: 'الدمام',
      experience: '8 سنوات',
      avatar: 'FK',
      nextAvailable: 'غداً'
    },
    {
      id: 4,
      name: 'د. كمال سعيد',
      specialty: 'الأمراض الجلدية',
      specialtyId: 'dermatology',
      rating: 4.5,
      reviews: 120,
      price: 2000,
      available: true,
      location: 'الرياض',
      experience: '7 سنوات',
      avatar: 'KS',
      nextAvailable: 'متاح الآن'
    },
  ]

  const filteredDoctors = useMemo(() => {
    return mockDoctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialtyId === selectedSpecialty
      const matchesPrice = doctor.price <= maxPrice
      const matchesRating = doctor.rating >= minRating

      return matchesSearch && matchesSpecialty && matchesPrice && matchesRating
    })
  }, [searchTerm, selectedSpecialty, maxPrice, minRating])


  const resetFilters = () => {
    setSearchTerm('')
    setSelectedSpecialty('all')
    setMaxPrice(10000)
    setMinRating(0)
  }

  return (
    <div className="animate-fade-in h-screen flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold gradient-text mb-2">البحث عن طبيب</h1>
        <p className="text-gray-600">ابحث عن أفضل الأطباء واحجز موعدك</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="card sticky top-4">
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
                    <option key={specialty.id} value={specialty.id}>
                      {specialty.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">السعر الأقصى</label>
                  <span className="text-sm font-bold text-primary-600">{maxPrice} دج</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>500 دج</span>
                  <span>10000 دج</span>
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

        {/* Results Area */}
        <div className="lg:w-3/4">
          {/* AI Assistant Banner - Compact */}
          <div className="card-gradient mb-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white border-0 p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">المساعد الطبي الذكي</h2>
                  <p className="text-primary-100 text-sm">احصل على توصية ذكية</p>
                </div>
              </div>
              <button className="bg-white text-primary-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-all text-sm shadow-lg">
                تشخيص الآن
              </button>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-gray-600">
              تم العثور على <span className="font-bold text-gray-900">{filteredDoctors.length}</span> طبيب
            </p>
          </div>

          <div className="space-y-4">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="card-gradient hover:shadow-xl transition-all duration-300 hover:scale-[1.01] border-2 border-gray-100"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Doctor Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        {doctor.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">{doctor.name}</h3>
                          {doctor.available && (
                            <span className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              متاح
                            </span>
                          )}
                        </div>
                        <p className="text-lg text-gray-700 font-medium mb-3">{doctor.specialty}</p>

                        {/* Rating and Info */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-lg">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold text-gray-900">{doctor.rating}</span>
                            <span className="text-gray-500">({doctor.reviews} تقييم)</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-primary-600" />
                            {doctor.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-primary-600" />
                            {doctor.nextAvailable}
                          </span>
                        </div>

                        <p className="text-sm text-gray-500">خبرة: {doctor.experience}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="md:w-48 flex flex-col gap-3">
                    <div className="text-center mb-2">
                      <p className="text-3xl font-bold gradient-text mb-1">{doctor.price} دج</p>
                      <p className="text-sm text-gray-500">للاستشارة</p>
                    </div>
                    <button className="btn-primary w-full flex items-center justify-center gap-2">
                      <Video className="w-5 h-5" />
                      <span>احجز موعد</span>
                    </button>
                    <button className="btn-outline w-full flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5" />
                      <span>اتصل</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="card-gradient text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-600 mb-2">لم يتم العثور على أطباء</p>
              <p className="text-gray-500">جرب تغيير معايير البحث أو تصفية النتائج</p>
              <button onClick={resetFilters} className="btn-secondary mt-4">
                مسح كل التصفيات
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientSearch

