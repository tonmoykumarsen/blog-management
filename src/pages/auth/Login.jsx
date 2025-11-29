import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../contexts/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useContext(AuthContext)
  const nav = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await login({ email, password })
    if (res.ok) nav('/admin')
    else setError(res.error || 'Login failed')
  }

  return (
    <div className="max-w-md mx-auto mt-24 p-8 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Admin Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full px-4 py-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full px-4 py-2 border rounded" />
        {error && <div className="text-red-600">{error}</div>}
        <button className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded">Login</button>
      </form>
    </div>
  )
}
