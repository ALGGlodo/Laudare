import { useState } from 'react'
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
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Review notes from Chapter 3', tag: 'Thesis', done: false },
    { id: 2, name: 'Submit Activity from Subject: P.E', tag: 'Subject', done: false }
  ])

  const tasksDone = tasks.filter(t => t.done).length

  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Nudge />
            <Stats
              tasksDone={tasksDone}
              tasksTotal={tasks.length}
              streak={5}
              sessions={12}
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