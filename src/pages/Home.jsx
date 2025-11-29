import { useContext } from 'react'
import PostCard from '../components/PostCard'
import { PostContext } from '../contexts/PostContext'

export default function Home() {
  const { posts } = useContext(PostContext)
  const featured = posts.find(p => p.featured) || posts[0]

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <span className="px-4 py-2 bg-white/20 rounded-full text-sm font-semibold inline-block mb-4">✨ Featured Stories</span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Stories That <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">Inspire & Educate</span></h1>
            <p className="text-lg text-purple-100 mb-6">Discover articles from passionate writers and industry experts.</p>
          </div>
        </div>
      </div>

      {/* Featured */}
      {featured && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-72 lg:h-auto">
                <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-12">
                <div className="mb-4"><span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-sm">{featured.category}</span></div>
                <h2 className="text-2xl font-bold mb-4">{featured.title}</h2>
                <p className="text-gray-600 mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-4">
                  <img src={featured.authorImage} className="w-12 h-12 rounded-full border-2 border-purple-100" />
                  <div>
                    <div className="font-semibold">{featured.author}</div>
                    <div className="text-sm text-gray-500">{featured.date} • {featured.readTime}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Latest Articles</h3>
            <p className="text-gray-500">Fresh perspectives from our community</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(p => <PostCard key={p.id} post={p} />)}
        </div>
      </section>
    </div>
  )
}
