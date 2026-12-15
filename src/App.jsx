import { useEffect, useState } from 'react'
import { CounterCard } from './components/CounterCard.jsx'
import { TodoCard } from './components/TodoCard.jsx'
import './App.css'

export default function App() {
  const [theme, setTheme] = useState('light')
  const [name, setName] = useState('Developer')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">Simple React Practice App</h1>
          <p className="app-subtitle">
            A lightweight playground to test React hooks, components, and Antigravity.
          </p>
        </div>
        <button type="button" className="theme-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
        </button>
      </header>

      <section className="greeting-banner" aria-label="Greeting practice">
        <p className="greeting-text">
          Hello, {name.trim() || 'friend'}! Ready to practice React.
        </p>
        <input
          className="greeting-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name..."
          aria-label="Your name"
        />
      </section>

      <div className="grid">
        <CounterCard />
        <TodoCard />
      </div>
    </main>
  )
}
