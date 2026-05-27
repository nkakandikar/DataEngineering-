import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import topics, { categories } from '../data/topics'

export default function Dashboard() {
  const { user, progress } = useAuth()

  const completedCount = topics.filter(t => progress[t.id]).length
  const progressPct = Math.round((completedCount / topics.length) * 100)

  return (
    <div>
      <Navbar />
      <div className="container dashboard">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name?.split(' ')[0]}!</h1>
          <p>Continue your Data Engineering &amp; AI Architecture learning journey.</p>
        </div>

        <div className="progress-bar-container">
          <h3>Overall Progress</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="progress-text">
            {completedCount} of {topics.length} topics explored ({progressPct}%)
            {Object.keys(progress).filter(k => k.startsWith('quiz_')).length > 0 && (
              <span> &middot; {Object.keys(progress).filter(k => k.startsWith('quiz_')).length} quizzes completed</span>
            )}
          </div>
        </div>

        {categories.map(cat => {
          const catTopics = topics.filter(t => t.category === cat.name)
          if (catTopics.length === 0) return null

          return (
            <div key={cat.name}>
              <h2 className="section-title">{cat.icon} {cat.name}</h2>
              <div className="topics-grid">
                {catTopics.map(topic => (
                  <Link to={`/topic/${topic.id}`} key={topic.id}>
                    <div className="topic-card" style={{
                      borderTop: progress[topic.id] ? '3px solid var(--accent-green)' : '3px solid transparent'
                    }}>
                      <div className="card-icon">{topic.icon}</div>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                      <div className="card-footer">
                        <span className={`card-tag tag-${topic.level}`}>{topic.level}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          {progress[`quiz_${topic.id}`] && (
                            <span style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>
                              Quiz: {progress[`quiz_${topic.id}`].score}/{progress[`quiz_${topic.id}`].total}
                            </span>
                          )}
                          {progress[topic.id] && (
                            <span className="card-status">Explored</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
