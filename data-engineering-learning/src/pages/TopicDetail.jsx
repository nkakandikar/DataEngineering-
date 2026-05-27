import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import LiveCodeEditor from '../components/LiveCodeEditor'
import Quiz from '../components/Quiz'
import topics from '../data/topics'

export default function TopicDetail() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('learn')
  const { markTopicComplete } = useAuth()

  const topic = topics.find(t => t.id === id)

  useEffect(() => {
    if (topic) {
      markTopicComplete(topic.id)
    }
  }, [topic?.id])

  if (!topic) {
    return (
      <div>
        <Navbar />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Topic not found</h2>
          <Link to="/dashboard" style={{ color: 'var(--accent-blue)', marginTop: '16px', display: 'inline-block' }}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'learn', label: 'Learn', icon: '📖' },
    { id: 'code', label: 'Live Code', icon: '💻' },
    { id: 'quiz', label: 'Quiz', icon: '🎯' },
    { id: 'resources', label: 'Resources', icon: '🔗' },
  ]

  return (
    <div>
      <Navbar />
      <div className="container topic-detail">
        <div className="topic-hero">
          <div className="breadcrumb">
            <Link to="/dashboard">Dashboard</Link> / {topic.category} / {topic.title}
          </div>
          <h1>{topic.icon} {topic.title}</h1>
          <p>{topic.description}</p>
          <div style={{ marginTop: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span className={`card-tag tag-${topic.level}`}>{topic.level}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {topic.content.sections.length} sections &middot; {topic.codeSnippets?.length || 0} code examples &middot; {topic.quiz?.length || 0} quiz questions
            </span>
          </div>
        </div>

        <div className="tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'learn' && (
          <div>
            {topic.content.sections.map((section, i) => (
              <div className="content-section" key={i}>
                {section.title && (
                  <div>
                    <span className="step-indicator">
                      {section.title.toLowerCase().startsWith('step') ? '' : `Section ${i + 1}`}
                    </span>
                    <h2>{section.title}</h2>
                  </div>
                )}

                {section.body && (
                  <div>
                    {section.body.split('\n\n').map((paragraph, pi) => {
                      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                        return <h3 key={pi}>{paragraph.replace(/\*\*/g, '')}</h3>
                      }

                      if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
                        const items = paragraph.split('\n').filter(Boolean)
                        const isOrdered = paragraph.startsWith('1.')
                        const ListTag = isOrdered ? 'ol' : 'ul'
                        return (
                          <ListTag key={pi}>
                            {items.map((item, ii) => {
                              const text = item.replace(/^[-\d.]+\s*/, '')
                              return (
                                <li key={ii} dangerouslySetInnerHTML={{
                                  __html: text
                                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                    .replace(/`(.*?)`/g, '<code>$1</code>')
                                }} />
                              )
                            })}
                          </ListTag>
                        )
                      }

                      return (
                        <p key={pi} dangerouslySetInnerHTML={{
                          __html: paragraph
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/`(.*?)`/g, '<code>$1</code>')
                            .replace(/\n/g, '<br />')
                        }} />
                      )
                    })}
                  </div>
                )}

                {section.diagram && (
                  <div className="architecture-diagram">{section.diagram}</div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'code' && (
          <div>
            {topic.codeSnippets && topic.codeSnippets.length > 0 ? (
              <LiveCodeEditor snippets={topic.codeSnippets} />
            ) : (
              <div className="content-section" style={{ textAlign: 'center', padding: '60px' }}>
                <p>No code examples available for this topic yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div>
            {topic.quiz && topic.quiz.length > 0 ? (
              <Quiz questions={topic.quiz} topicId={topic.id} />
            ) : (
              <div className="content-section" style={{ textAlign: 'center', padding: '60px' }}>
                <p>No quiz available for this topic yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="content-section">
            <h2>Online Resources</h2>
            <p>Curated learning materials to deepen your understanding of {topic.title}.</p>
            <div className="resources-grid">
              {topic.content.resources?.map((resource, i) => (
                <a
                  key={i}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-card"
                >
                  <h4>{resource.title}</h4>
                  <p>{resource.desc}</p>
                  <span className="resource-link">Visit Resource</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
