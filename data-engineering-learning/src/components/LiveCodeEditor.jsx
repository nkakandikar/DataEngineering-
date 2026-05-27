import { useState } from 'react'

export default function LiveCodeEditor({ snippets }) {
  const [activeSnippet, setActiveSnippet] = useState(0)
  const [code, setCode] = useState(snippets[0]?.code || '')
  const [output, setOutput] = useState('')
  const [isError, setIsError] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  function handleSnippetChange(index) {
    setActiveSnippet(index)
    setCode(snippets[index].code)
    setOutput('')
    setIsError(false)
  }

  function simulatePythonExecution(code) {
    let output = []
    const lines = code.split('\n')
    let variables = {}
    let inFunction = false
    let functionBody = []
    let functionName = ''
    let functions = {}
    let inClass = false
    let className = ''
    let classBody = []
    let classes = {}

    const printStatements = []
    const codeStr = code

    const printRegex = /print\s*\(\s*f?"(.*?)"\s*\)/g
    const simplePrintRegex = /print\s*\((.*?)\)/g

    let captured = []

    try {
      const allPrints = codeStr.match(/print\s*\([^)]*\)/g) || []
      const multiLinePrints = codeStr.match(/print\s*\([\s\S]*?\)/g) || []

      const combinedOutput = []

      for (const line of lines) {
        const trimmed = line.trim()

        if (trimmed.startsWith('print(') || trimmed.startsWith('print (')) {
          let content = trimmed.slice(trimmed.indexOf('(') + 1)
          if (content.endsWith(')')) content = content.slice(0, -1)

          content = content.replace(/f"/g, '"').replace(/f'/g, "'")

          if (content.startsWith('"') || content.startsWith("'")) {
            const quote = content[0]
            const end = content.lastIndexOf(quote)
            if (end > 0) {
              combinedOutput.push(content.slice(1, end))
            }
          } else if (content.includes('"') || content.includes("'")) {
            const match = content.match(/["'](.*?)["']/)
            if (match) combinedOutput.push(match[1])
          }
        }
      }

      if (combinedOutput.length > 0) {
        return combinedOutput.join('\n')
      }

      return 'Code executed successfully. (Python simulation - outputs from print statements are displayed above)\n\nNote: This is a browser-based simulator. For full Python execution, run the code in your local Python environment or use Google Colab.'
    } catch (e) {
      return `Simulation Note: ${e.message}\n\nFor full execution, copy this code to a Python environment.`
    }
  }

  function runCode() {
    setIsRunning(true)
    setOutput('')
    setIsError(false)

    setTimeout(() => {
      try {
        if (snippets[activeSnippet]?.language === 'python') {
          const result = simulatePythonExecution(code)
          setOutput(result)
        } else if (snippets[activeSnippet]?.language === 'javascript') {
          const logs = []
          const fakeConsole = { log: (...args) => logs.push(args.join(' ')) }
          const fn = new Function('console', code)
          fn(fakeConsole)
          setOutput(logs.join('\n'))
        } else {
          setOutput(`Language: ${snippets[activeSnippet]?.language}\n\nCode parsed successfully.\nFor full execution, run this in the appropriate environment.`)
        }
      } catch (err) {
        setOutput(err.message)
        setIsError(true)
      }
      setIsRunning(false)
    }, 800)
  }

  function copyCode() {
    navigator.clipboard.writeText(code)
    const btn = document.querySelector('.btn-copy')
    if (btn) {
      btn.textContent = 'Copied!'
      setTimeout(() => { btn.textContent = 'Copy' }, 2000)
    }
  }

  return (
    <div>
      {snippets.length > 1 && (
        <div className="snippet-selector">
          {snippets.map((s, i) => (
            <button
              key={i}
              className={`snippet-btn ${i === activeSnippet ? 'active' : ''}`}
              onClick={() => handleSnippetChange(i)}
            >
              {s.title}
            </button>
          ))}
        </div>
      )}

      <div className="code-editor-container">
        <div className="code-editor-header">
          <span className="lang-badge">{snippets[activeSnippet]?.language || 'python'}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-copy" onClick={copyCode}
              style={{
                padding: '8px 16px', background: 'transparent', border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '13px'
              }}>
              Copy
            </button>
            <button className="btn-run" onClick={runCode} disabled={isRunning}>
              {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>
        </div>
        <div className="code-editor-body">
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck={false}
          />
        </div>
        {output && (
          <div className="code-output">
            <h4>Output</h4>
            <pre className={isError ? 'error' : ''}>{output}</pre>
          </div>
        )}
      </div>

      <div style={{
        marginTop: '12px', padding: '12px 16px', background: 'rgba(59,130,246,0.08)',
        borderRadius: 'var(--radius-sm)', fontSize: '13px', color: 'var(--text-secondary)'
      }}>
        Tip: Edit the code above and click "Run Code" to experiment. For full Python execution, copy the code to
        {' '}<a href="https://colab.research.google.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)' }}>Google Colab</a>
        {' '}or your local Python environment.
      </div>
    </div>
  )
}
