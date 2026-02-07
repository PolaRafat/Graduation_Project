import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
    Star, MapPin, Clock, ShieldCheck, Share2, Calendar,
    MessageSquare, FileText, User, ChevronRight, DollarSign,
    Languages, GraduationCap, Stethoscope
} from 'lucide-react'
import Avatar from '../components/Avatar'

const PublicDoctorProfile = () => {
    const { id } = useParams()
    const [activeTab, setActiveTab] = useState('overview')

    // Mock Data (Shared with Directory)
    const doctors = [
        {
            id: 1,
            name: 'د. أحمد محمد',
            specialty: 'طب القلب',
            rating: 4.9,
            reviews: 156,
            price: 500,
            province: 'القاهرة',
            available: true,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'استشاري أمراض القلب والأوعية الدموية، خبرة أكثر من 15 عاماً في قسطرة القلب وعلاج ارتفاع ضغط الدم.',
            experience: 15,
            languages: ['العربية', 'الإنجليزية'],
            location: 'القاهرة، مدينة نصر'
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
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'أخصائية طب الأطفال وحديثي الولادة، متخصصة في متابعة النمو والتطور وعلاج حساسية الصدر عند الأطفال.',
            experience: 10,
            languages: ['العربية', 'الفرنسية'],
            location: 'الإسكندرية، سموحة'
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
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'طبيب أسنان متخصص في تجميل الأسنان والتركيبات الثابتة والمتحركة، وزراعة الأسنان.',
            experience: 8,
            languages: ['العربية', 'الإنجليزية'],
            location: 'الجيزة، الدقي'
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
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'استشارية طب وجراحة العيون، متخصصة في تصحيح الإبصار بالليزك وعلاج المياه البيضاء والزرقاء.',
            experience: 12,
            languages: ['العربية', 'الألمانية'],
            location: 'المنصورة، المشاية'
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
            image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'أخصائي جراحة العظام والمفاصل، متخصص في علاج إصابات الملاعب والمناظير.',
            experience: 7,
            languages: ['العربية', 'الإنجليزية'],
            location: 'القاهرة، المعادي'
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
            image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300&h=300',
            about: 'استشارية الأمراض الجلدية والتجميل والليزر، خبرة في حقن الفيلر والبوتوكس وعلاج مشاكل البشرة.',
            experience: 20,
            languages: ['العربية', 'الفرنسية', 'الإنجليزية'],
            location: 'طنطا، شارع البحر'
        }
    ]

    const doctor = doctors.find(d => d.id === Number(id)) || doctors[0]

    const tabs = [
        { id: 'overview', label: 'نظرة عامة', icon: User },
        { id: 'cv', label: 'السيرة الذاتية', icon: FileText },
        { id: 'reviews', label: 'التقييمات', icon: MessageSquare },
    ]

    return (
        <div className="min-h-screen bg-gray-50 pb-12" dir="rtl">
            {/* Header / Breadcrumb */}
            <div className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Link to="/" className="hover:text-primary-600 transition-colors">الرئيسية</Link>
                        <ChevronRight className="w-4 h-4" />
                        <Link to="/doctors" className="hover:text-primary-600 transition-colors">الأطباء</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-gray-900 font-medium">{doctor.name}</span>
                    </div>
                </div>
            </div>

            {/* Hero Profile Card */}
            <div className="container mx-auto px-4 -mt-0 py-8">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative p-8">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Image */}
                        <div className="flex-shrink-0 relative mx-auto md:mx-0">
                            <div className="w-48 h-48 rounded-3xl overflow-hidden ring-4 ring-gray-50 shadow-lg">
                                <Avatar
                                    name={doctor.name}
                                    src={doctor.image}
                                    size="full"
                                    rounded="rounded-none"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {doctor.verified && (
                                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border border-gray-100 flex items-center gap-1 min-w-max">
                                    <ShieldCheck className="w-4 h-4 text-blue-500 fill-blue-500" />
                                    <span className="text-xs font-bold text-gray-700">حساب موثق</span>
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-right space-y-4">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">
                                        <Stethoscope className="w-4 h-4" />
                                        <span>{doctor.specialty}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 bg-yellow-50 px-3 py-2 rounded-xl">
                                    <span className="text-xl font-bold text-gray-900">{doctor.rating}</span>
                                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                    <span className="text-xs text-gray-500 block border-r border-gray-200 mr-2 pr-2">
                                        {doctor.reviews} تقييم
                                    </span>
                                </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed max-w-3xl text-sm md:text-base">
                                {doctor.about}
                            </p>

                            <div className="flex items-center justify-center md:justify-start gap-3 pt-4">
                                <button className="btn-primary px-8 py-3 w-full md:w-auto flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20">
                                    <Calendar className="w-5 h-5" />
                                    <span>حجز موعد</span>
                                </button>
                                <button className="p-3 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="container mx-auto px-4 mb-8">
                <div className="flex justify-center">
                    <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 inline-flex gap-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                                    ${activeTab === tab.id
                                        ? 'bg-primary-600 text-white shadow-md'
                                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                    }
                                `}
                            >
                                <tab.icon className="w-4 h-4" />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Cards */}
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Info Cards */}
                    <div className="flex flex-col gap-4">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">الخبرة</p>
                                <p className="text-lg font-bold text-gray-900">{doctor.experience} سنوات</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                <GraduationCap className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">سعر الكشف</p>
                                <p className="text-lg font-bold text-gray-900">{doctor.price} د.ج</p>
                            </div>
                            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                                <DollarSign className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">اللغات</p>
                                <p className="text-lg font-bold text-gray-900">{doctor.languages.join('، ')}</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                                <Languages className="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Location */}
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary-600" />
                                الموقع
                            </h3>
                            <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                        <MapPin className="w-5 h-5 text-gray-500" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{doctor.location}</span>
                                </div>
                                <button className="text-primary-600 text-sm font-bold hover:underline">
                                    عرض على الخريطة
                                </button>
                            </div>
                        </div>

                        {/* Work Hours */}
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-primary-600" />
                                أوقات العمل
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                    <span className="text-gray-600">السبت - الخميس</span>
                                    <span className="font-bold text-gray-900">09:00 ص - 05:00 م</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                    <span className="text-gray-600">الجمعة</span>
                                    <span className="font-bold text-red-500 bg-red-50 px-3 py-1 rounded-lg text-xs">مغلق</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Sticky Mobile Booking Button */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 md:hidden z-50">
                <button className="btn-primary w-full py-3 shadow-lg shadow-primary-500/20">
                    حجز موعد
                </button>
            </div>
        </div>
    )
}

export default PublicDoctorProfile
