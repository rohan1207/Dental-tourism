import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'Fly & Fix Your Smile in 7 Days: A Complete Guide to Dental Tourism in India',
    excerpt: 'Discover how you can save 70% on dental treatments while exploring India\'s rich culture and heritage.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
    date: '2024-01-15',
    readTime: '5 min read',
    category: 'Dental Tourism',
    featured: true,
  },
  {
    id: 2,
    title: 'Dental Implants Cost Comparison: India vs USA, UK, UAE',
    excerpt: 'A detailed breakdown of costs, quality, and what to expect when choosing India for dental implants.',
    image: 'https://images.unsplash.com/photo-1606811971618-4486c8d3e0b6?w=800',
    date: '2024-01-10',
    readTime: '7 min read',
    category: 'Cost Guide',
    featured: false,
  },
  {
    id: 3,
    title: 'Best Hotels Near Our Clinic: Where to Stay During Your Treatment',
    excerpt: 'Top-rated hotels within 5-10 minutes of our clinic, from budget-friendly to luxury options.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    date: '2024-01-05',
    readTime: '4 min read',
    category: 'Travel Guide',
    featured: false,
  },
  {
    id: 4,
    title: 'Patient Success Story: How Sarah Saved $12,000 on Her Smile Makeover',
    excerpt: 'Read about Sarah\'s journey from USA to India and how she got her dream smile at a fraction of the cost.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    date: '2023-12-28',
    readTime: '6 min read',
    category: 'Success Stories',
    featured: false,
  },
  {
    id: 5,
    title: 'What to Pack for Your Dental Tourism Trip to India',
    excerpt: 'Essential items and travel tips to ensure a comfortable and stress-free dental tourism experience.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    date: '2023-12-20',
    readTime: '3 min read',
    category: 'Travel Tips',
    featured: false,
  },
  {
    id: 6,
    title: 'Understanding Dental Tourism: Everything You Need to Know',
    excerpt: 'A comprehensive guide to dental tourism, including benefits, process, and what to expect.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
    date: '2023-12-15',
    readTime: '8 min read',
    category: 'Education',
    featured: false,
  },
]

export default function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <section
      id="blog"
      ref={ref}
      className="py-24 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Blog & Education Center
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights, patient stories, and guides to help you make informed decisions
          </p>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative aspect-video md:aspect-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>Featured</span>
                    </span>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 group"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center space-x-2 text-blue-600 font-semibold text-sm group-hover:text-blue-700"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            View All Articles
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

