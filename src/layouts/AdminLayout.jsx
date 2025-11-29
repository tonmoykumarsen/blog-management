import { BookOpen } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="w-64 bg-white border-r p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white">
              <BookOpen />
            </div>
            <div>
              <div className="font-bold text-purple-600 text-lg">Insightful Admin</div>
              <div className="text-sm text-gray-500">All Content</div>
            </div>
          </div>

          <nav className="space-y-2">
            <Link to="/admin/posts" className="block px-3 py-2 rounded-lg hover:bg-gray-100">Posts</Link>
            <Link to="/admin/posts/new" className="block px-3 py-2 rounded-lg hover:bg-gray-100">New Post</Link>
          </nav>
        </aside>

        <div className="flex-1 p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
