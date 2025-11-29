import { nanoid } from 'nanoid'; // optional; if not installed we'll fallback
import { createContext, useState } from 'react'

export const PostContext = createContext()

const initialPosts = [
  {
    id: '1',
    title: 'The Future of Web Development: Trends to Watch in 2024',
    excerpt: 'Explore the cutting-edge technologies and methodologies reshaping how we build for the web.',
    author: 'Sarah Johnson',
    authorImage: 'https://i.pravatar.cc/150?img=1',
    date: 'Dec 15, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    category: 'Technology',
    views: 12453,
    likes: 892,
    comments: 67,
    featured: true
  },
  {
    id: '2',
    title: 'Mastering Modern CSS: Grid, Flexbox, and Beyond',
    excerpt: 'Deep dive into advanced CSS techniques that will transform your layouts and designs.',
    author: 'Michael Chen',
    authorImage: 'https://i.pravatar.cc/150?img=12',
    date: 'Dec 12, 2024',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800',
    category: 'Design',
    views: 8921,
    likes: 654,
    comments: 45
  },
  {
    id: '3',
    title: 'Building Scalable APIs with Node.js and Express',
    excerpt: 'Learn best practices for creating robust, maintainable backend services.',
    author: 'Alex Rivera',
    authorImage: 'https://i.pravatar.cc/150?img=33',
    date: 'Dec 10, 2024',
    readTime: '15 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    category: 'Backend',
    views: 15234,
    likes: 1203,
    comments: 89
  }
]

export function PostProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts)

  const createPost = (data) => {
    const id = (typeof nanoid === 'function') ? nanoid() : String(Date.now())
    const newPost = { id, views: 0, likes: 0, comments: 0, ...data }
    setPosts(prev => [newPost, ...prev])
    return newPost
  }

  const updatePost = (id, updates) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const deletePost = (id) => {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  const getPost = (id) => posts.find(p => p.id === id)

  return (
    <PostContext.Provider value={{ posts, createPost, updatePost, deletePost, getPost }}>
      {children}
    </PostContext.Provider>
  )
}
