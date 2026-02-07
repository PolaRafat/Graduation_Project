import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, Clock, Share2, Facebook, Twitter, Linkedin, Tag } from 'lucide-react'
import { blogPosts, BlogPost } from '../data/blogPosts'
import Footer from '../components/Footer'
import { useEffect } from 'react'

const BlogPostDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const post = blogPosts.find(p => p.id === id)
    const relatedPosts = blogPosts
        .filter(p => p.category === post?.category && p.id !== post?.id)
        .slice(0, 2)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">المقال غير موجود</h2>
                    <button
                        onClick={() => navigate('/blog')}
                        className="btn-primary"
                    >
                        العودة للمدونة
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Header */}
            <div className={`relative h-[400px] ${post.image} flex items-center`}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="container mx-auto px-4 relative z-10 pt-20">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
                    >
                        <ArrowRight className="w-5 h-5" />
                        <span>العودة للمدونة</span>
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600 text-white text-sm font-semibold mb-4">
                            <Tag className="w-4 h-4" />
                            {post.category}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-4xl leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-white/90">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <User className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">{post.author}</p>
                                    <p className="text-xs text-white/70">{post.authorRole}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm bg-black/20 px-3 py-1.5 rounded-lg">
                                <Calendar className="w-4 h-4" />
                                <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm bg-black/20 px-3 py-1.5 rounded-lg">
                                <Clock className="w-4 h-4" />
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
                        >
                            <div
                                className="prose prose-lg max-w-none prose-p:text-gray-600 prose-headings:text-gray-900 prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-700"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />

                            <div className="border-t border-gray-100 mt-12 pt-8 flex items-center justify-between">
                                <p className="font-bold text-gray-900">شارك المقال:</p>
                                <div className="flex gap-2">
                                    <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                                        <Facebook className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-sky-100 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                                        <Twitter className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                        <Linkedin className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-600 hover:text-white transition-all">
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Author Card */}
                        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <User className="w-10 h-10 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{post.author}</h3>
                            <p className="text-sm text-primary-600 font-medium mb-4">{post.authorRole}</p>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                متخصص في تقديم المحتوى الطبي الموثوق ومساعدة المرضى على فهم حالتهم الصحية بشكل أفضل.
                            </p>
                            <button className="btn-outline w-full text-sm">عرض كل المقالات</button>
                        </div>

                        {/* Related Posts */}
                        {relatedPosts.length > 0 && (
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">مقالات ذات صلة</h3>
                                <div className="space-y-4">
                                    {relatedPosts.map(related => (
                                        <Link
                                            key={related.id}
                                            to={`/blog/${related.id}`}
                                            className="block bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-4 group"
                                        >
                                            <h4 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                                                {related.title}
                                            </h4>
                                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {related.date}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default BlogPostDetail
