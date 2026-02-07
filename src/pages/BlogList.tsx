import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Calendar, User, ArrowLeft, BookOpen, Tag } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'
import Footer from '../components/Footer'

// Animations
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const BlogList = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const categories = ['all', ...Array.from(new Set(blogPosts.map(post => post.category)))]

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.includes(searchTerm) || post.excerpt.includes(searchTerm)
        const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <BookOpen className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">المدونة الطبية</h1>
                        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                            اكتشف أحدث المقالات الطبية والنصائح الصحية من نخبة الأطباء المتخصصين
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 -mt-8 relative z-20">
                {/* Search and Filter */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-12">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative">
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="ابحث في المقالات..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pr-12 pl-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-3 rounded-xl whitespace-nowrap font-medium transition-all ${selectedCategory === category
                                            ? 'bg-primary-600 text-white shadow-lg'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {category === 'all' ? 'الكل' : category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Blog Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredPosts.map((post) => (
                        <motion.div
                            key={post.id}
                            variants={fadeInUp}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                        >
                            <div className={`h-48 ${post.image} flex items-center justify-center relative overflow-hidden`}>
                                <BookOpen className="w-16 h-16 text-gray-400 opacity-50 transform group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-600 flex items-center gap-1 shadow-sm">
                                    <Tag className="w-3 h-3" />
                                    {post.category}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        <span>{post.date}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User className="w-4 h-4" />
                                        <span>{post.author}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                                    {post.excerpt}
                                </p>

                                <Link
                                    to={`/blog/${post.id}`}
                                    className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
                                >
                                    <span>اقرأ المزيد</span>
                                    <ArrowLeft className="w-5 h-5" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3>
                        <p className="text-gray-500">جرب البحث بكلمات مختلفة أو تغيير التصنيف</p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    )
}

export default BlogList
