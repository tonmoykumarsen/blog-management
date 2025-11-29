import { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { PostContext } from '../contexts/PostContext'

export default function SinglePost() {
  const { id } = useParams()
  const { getPost } = useContext(PostContext)
  const post = getPost(id)

  if (!post) return <div className="p-8">Post not found</div>

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <img src={post.image} className="w-full h-64 object-cover rounded-xl mb-8" />
      <div className="mb-4">
        <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-sm">{post.category}</span>
      </div>
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <div className="flex items-center gap-4 mb-6">
        <img src={post.authorImage} className="w-10 h-10 rounded-full" />
        <div>
          <div className="font-medium">{post.author}</div>
          <div className="text-gray-500 text-sm">{post.date} • {post.readTime}</div>
        </div>
      </div>
      <div className="prose max-w-none text-gray-700">
        <p>{post.excerpt}</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a eros magna. (Extend content for preview.)</p>
      </div>
    </div>
  )
}
