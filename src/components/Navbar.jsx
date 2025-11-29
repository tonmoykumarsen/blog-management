import { Search, User } from 'lucide-react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const nav = useNavigate()

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold">T</div>
              <span className="text-lg font-bold text-gray-900">Blog</span>
            </Link>

            <div className="hidden lg:flex space-x-2">
              <Link to="/" className="px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Home</Link>
              <Link to="/blog" className="px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50">Blog</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input className="w-full pl-10 pr-3 py-2 rounded-lg bg-gray-50 border border-gray-200" placeholder="Search articles..." />
              </div>
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center cursor-pointer">
                  <User className="w-4 h-4" />
                </div>
                <button onClick={() => { logout(); nav('/') }} className="text-sm text-gray-700">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
