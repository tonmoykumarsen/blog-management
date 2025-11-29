import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
      <div className="relative overflow-hidden h-56">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>

      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">{post.category} • {post.readTime}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          <Link to={`/post/${post.id}`} className="hover:text-purple-600">{post.title}</Link>
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={post.authorImage} className="w-9 h-9 rounded-full" />
            <div className="text-sm">
              <div className="font-medium text-gray-900">{post.author}</div>
              <div className="text-gray-500">{post.date}</div>
            </div>
          </div>

          <Link to={`/post/${post.id}`} className="text-sm text-purple-600 font-semibold">Read</Link>
        </div>
      </div>
    </article>
  )
}
