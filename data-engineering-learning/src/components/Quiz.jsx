import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Quiz({ questions, topicId }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const { saveQuizScore } = useAuth()

  const letters = ['A', 'B', 'C', 'D']
  const q = questions[currentQ]

  function handleSelect(index) {
    if (selected !== null) return
    setSelected(index)
    setShowExplanation(true)
    if (index === q.correct) {
      setScore(prev => prev + 1)
    }
  }

  function handleNext() {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1)
      setSelected(null)
      setShowExplanation(false)
    } else {
      const finalScore = selected === q.correct ? score : score
      saveQuizScore(topicId, finalScore, questions.length)
      setFinished(true)
    }
  }

  function handleRetry() {
    setCurrentQ(0)
    setSelected(null)
    setShowExplanation(false)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    const grade = pct >= 80 ? 'great' : pct >= 50 ? 'good' : 'needs-work'
    const message = pct >= 80 ? 'Excellent work!' : pct >= 50 ? 'Good effort! Review the topics you missed.' : 'Keep studying! Review the material and try again.'

    return (
      <div className="quiz-container">
        <div className="score-card">
          <div className={`score-circle ${grade}`}>
            {pct}%
            <small>{score}/{questions.length}</small>
          </div>
          <h2>{message}</h2>
          <p>You answered {score} out of {questions.length} questions correctly.</p>
          <div>
            <button className="btn-retry" onClick={handleRetry}>Try Again</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Knowledge Check</h2>
        <span className="quiz-progress">
          Question {currentQ + 1} of {questions.length}
        </span>
      </div>

      <div className="question-card">
        <h3>{q.question}</h3>

        <div className="options-list">
          {q.options.map((opt, i) => {
            let className = 'option-btn'
            if (selected !== null) {
              if (i === q.correct) className += ' correct'
              else if (i === selected && i !== q.correct) className += ' wrong'
            }
            return (
              <button
                key={i}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
              >
                <span className="option-letter">{letters[i]}</span>
                <span>{opt}</span>
              </button>
            )
          })}
        </div>

        {showExplanation && (
          <div className="explanation-box">
            <strong>{selected === q.correct ? 'Correct!' : 'Incorrect.'}</strong>{' '}
            {q.explanation}
          </div>
        )}

        {selected !== null && (
          <div style={{ marginTop: '24px', textAlign: 'right' }}>
            <button className="btn-next" onClick={handleNext}>
              {currentQ < questions.length - 1 ? 'Next Question' : 'See Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
