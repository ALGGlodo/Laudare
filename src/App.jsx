import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Nudge from './components/Nudge'
import Stats from './components/Stats'
import Planner from './components/Planner'
import Progress from './pages/Progress'
import Profile from './pages/Profile'

function App() {
 const [tasks, setTasks] = useState ([])

  const [sessions, setSessions] = useState(() => {
    return Number(localStorage.getItem('sessions')) || 0
  })

  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem('streak')) || 0
  })

  useEffect(() => {
    const today = new Date().toDateString()
    const lastVisit = localStorage.getItem('lastVisit')

  if (lastVisit === today) return

  if (lastVisit === new Date(Date.now() - 86400000).toDateString()) {
    const newStreak = streak + 1
    setStreak(newStreak)
    localStorage.setItem('streak', newStreak)
  } else {
    setStreak(0)
    localStorage.setItem('streak', 0)
  }

  localStorage.setItem('lastVisit', today)
}, [])

function handleStartSession() {
  const newSessions = sessions + 1
  setSessions(newSessions)
  localStorage.setItem('sessions', newSessions)
}

const tasksDone = tasks.filter(t => t.done).length

  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero onStart={handleStartSession} />
            <Nudge />
            <Stats
              tasksDone={tasksDone}
              tasksTotal={tasks.length}
              streak={streak}
              sessions={sessions}
            />
            <Planner onTasksChange={setTasks} />
          </>
        } />
        <Route path="/progress" element={<Progress tasks={tasks} />} />
        <Route path="/profile" element={<Profile tasks={tasks} />} />
      </Routes>
    </div>
  )
}

export default App