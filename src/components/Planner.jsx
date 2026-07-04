import { useState } from 'react'

const TAGS = ['Thesis', 'Subject', 'Projects', 'Personal', 'Other']

function Planner({ onTasksChange }) {
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Review notes from Chapter 3', tag: 'Thesis', done: false },
    { id: 2, name: 'Submit Activity from Subject: P.E', tag: 'Subject', done: false },
  ])
  const [input, setInput] = useState('')
  const [tag, setTag] = useState('Personal')

  function addTask() {
    if (input.trim() === '') return
    const newTask = { id: Date.now(), name: input, tag, done: false }
    const updated = [...tasks, newTask]
    setTasks(updated)
    onTasksChange(updated)
    setInput('')
  }

  function toggleTask(id) {
    const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)
    setTasks(updated)
    onTasksChange(updated)
  }

  function deleteTask(id) {
    const updated = tasks.filter(t => t.id !== id)
    setTasks(updated)
    onTasksChange(updated)
  }

  return (
    <div className="planner-card">
      <div className="planner-header">
        <span className="planner-title">📅 Today's tasks</span>
      </div>

      <div className="planner-input-row">
        <input
          className="planner-input"
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
        />
        <select
          className="planner-select"
          value={tag}
          onChange={e => setTag(e.target.value)}
        >
          {TAGS.map(t => <option key={t}>{t}</option>)}
        </select>
        <button className="planner-add-btn" onClick={addTask}>Add</button>
      </div>

      <div className="planner-list">
        {tasks.length === 0 && (
          <p className="planner-empty">No tasks to display yet</p>
        )}
        {tasks.map(task => (
          <div key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
            <button className="task-check" onClick={() => toggleTask(task.id)}>
              {task.done ? '✓' : '○'}
            </button>
            <div className="task-info">
              <span className="task-name">{task.name}</span>
              <span className={`task-tag tag-${task.tag.toLowerCase().replace(' ', '-')}`}>
                {task.tag}
              </span>
            </div>
            <button className="task-delete" onClick={() => deleteTask(task.id)}>✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Planner