import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PostContext } from '../../contexts/PostContext'

export default function AdminPosts() {
  const { posts, deletePost } = useContext(PostContext)
  const nav = useNavigate()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Published Articles</h1>
          <p className="text-gray-500">Manage your articles and track performance</p>
        </div>
        <div>
          <Link to="/admin/posts/new" className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">New Article</Link>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-4">
        <table className="w-full">
          <thead className="text-left text-xs text-gray-500 uppercase">
            <tr>
              <th className="py-3">Article</th>
              <th className="py-3">Author</th>
              <th className="py-3">Category</th>
              <th className="py-3">Stats</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-t">
                <td className="py-4">
                  <div className="flex items-center gap-4">
                    <img src={p.image} className="w-20 h-12 object-cover rounded" />
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="text-sm text-gray-500">{p.date}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <img src={p.authorImage} className="w-8 h-8 rounded-full" />
                    <div>{p.author}</div>
                  </div>
                </td>
                <td><div className="px-2 py-1 bg-purple-50 text-purple-600 rounded">{p.category}</div></td>
                <td>{p.views} views • {p.likes} likes</td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => nav(`/admin/posts/${p.id}/edit`)} className="px-3 py-1 bg-blue-50 text-blue-600 rounded">Edit</button>
                    <button onClick={() => deletePost(p.id)} className="px-3 py-1 bg-red-50 text-red-600 rounded">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
