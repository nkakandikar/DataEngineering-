import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [progress, setProgress] = useState({})

  useEffect(() => {
    const saved = localStorage.getItem('de_user')
    const savedProgress = localStorage.getItem('de_progress')
    if (saved) setUser(JSON.parse(saved))
    if (savedProgress) setProgress(JSON.parse(savedProgress))
  }, [])

  function login(name, email) {
    const u = { name, email }
    setUser(u)
    localStorage.setItem('de_user', JSON.stringify(u))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('de_user')
  }

  function markTopicComplete(topicId) {
    setProgress(prev => {
      const next = { ...prev, [topicId]: true }
      localStorage.setItem('de_progress', JSON.stringify(next))
      return next
    })
  }

  function saveQuizScore(topicId, score, total) {
    setProgress(prev => {
      const next = { ...prev, [`quiz_${topicId}`]: { score, total } }
      localStorage.setItem('de_progress', JSON.stringify(next))
      return next
    })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, progress, markTopicComplete, saveQuizScore }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
