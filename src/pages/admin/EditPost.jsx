import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PostContext } from '../../contexts/PostContext'

export default function EditPost() {
  const { id } = useParams()
  const { getPost, updatePost } = useContext(PostContext)
  const nav = useNavigate()
  const post = getPost(id)

  const [form, setForm] = useState(null)

  useEffect(() => {
    if (post) setForm({ ...post })
  }, [post])

  if (!post) return <div>Post not found</div>
  if (!form) return <div>Loading...</div>

  const handle = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    updatePost(id, form)
    nav('/admin/posts')
  }

  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold mb-4">Edit Post</h2>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl">
        <input required value={form.title} onChange={handle('title')} placeholder="Title" className="w-full px-4 py-2 border rounded" />
        <input value={form.excerpt} onChange={handle('excerpt')} placeholder="Excerpt" className="w-full px-4 py-2 border rounded" />
        <input value={form.image} onChange={handle('image')} placeholder="Hero image URL" className="w-full px-4 py-2 border rounded" />
        <div className="flex gap-2">
          <input value={form.category} onChange={handle('category')} placeholder="Category" className="px-4 py-2 border rounded w-1/2" />
          <input value={form.readTime} onChange={handle('readTime')} placeholder="Read time" className="px-4 py-2 border rounded w-1/2" />
        </div>

        <div className="flex items-center justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
