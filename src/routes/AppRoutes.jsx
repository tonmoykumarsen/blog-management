import { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import MainLayout from '../layouts/MainLayout'

import Blog from '../pages/Blog'
import Home from '../pages/Home'
import SinglePost from '../pages/SinglePost'
import Login from '../pages/auth/Login'

import CreatePost from '../pages/admin/CreatePost'
import EditPost from '../pages/admin/EditPost'
import AdminPosts from '../pages/admin/Posts'

import { AuthContext } from '../contexts/AuthContext'

export default function AppRoutes() {
  const { user } = useContext(AuthContext)

  return (
    <Routes>
      {/* Public */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/post/:id" element={<SinglePost />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={user ? <AdminLayout /> : <Navigate to="/login" replace />}>
        <Route index element={<AdminPosts/>} />
        <Route path="posts" element={<AdminPosts/>} />
        <Route path="posts/new" element={<CreatePost/>} />
        <Route path="posts/:id/edit" element={<EditPost/>} />
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
