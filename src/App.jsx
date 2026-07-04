import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Nudge from './components/Nudge'
import Stats from './components/Stats'
import Planner from './components/Planner'
import Profile from './Pages/Profile'
import Progress from './Pages/Progress'

function App() {
  const [tasks, setTasks] = useState([
      {id: 1, name: 'Review notes from Chapter 3', tag: 'Thesis', done: false},
      {id: 2, name: 'Submit Activity from Subject: P.E', tag: 'Subject', done: false}
  ])

  const tasksDone = tasks.filter(t => t .done).length

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Nudge />
      <Stats
        tasksDone={tasksDone}
        tasksTotal={tasks.length}
        streak={5}
        sessions={12}
      />
      <Planner onTasksChange={setTasks} />
    </div>
  )
}

export default App