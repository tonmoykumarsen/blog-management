import { useContext } from 'react'
import PostCard from '../components/PostCard'
import { PostContext } from '../contexts/PostContext'

export default function Blog() {
  const { posts } = useContext(PostContext)
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-6">All Articles</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  )
}
