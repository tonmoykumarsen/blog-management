import { createContext, useState } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // fake login
  const login = async ({ email, password }) => {
    // NOTE: replace with real API call
    if (email && password) {
      const fakeUser = { id: 1, name: 'Admin', email }
      setUser(fakeUser)
      return { ok: true }
    }
    return { ok: false, error: 'Missing credentials' }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
