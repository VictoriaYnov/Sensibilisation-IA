import { useState } from 'react'
import AccrocheScreen from './components/AccrocheScreen.jsx'
import DiagnosticScreen from './components/DiagnosticScreen.jsx'
import Quiz from './components/Quiz.jsx'
import ScoreScreen from './components/ScoreScreen.jsx'

// phases : 'accroche' | 'diagnostic' | 'quiz' | 'score'

export default function App() {
  const [phase, setPhase] = useState('accroche')
  const [score, setScore] = useState(0)

  function handleQuizFinish(finalScore) {
    setScore(finalScore)
    setPhase('score')
  }

  function handleRestart() {
    setScore(0)
    setPhase('accroche')
  }

  if (phase === 'accroche') {
    return <AccrocheScreen onStart={() => setPhase('diagnostic')} />
  }

  if (phase === 'diagnostic') {
    return <DiagnosticScreen onComplete={() => setPhase('quiz')} />
  }

  if (phase === 'quiz') {
    return <Quiz onFinish={handleQuizFinish} />
  }

  return <ScoreScreen score={score} total={4} onRestart={handleRestart} />
}
