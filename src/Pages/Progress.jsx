function Progress({tasks}) {
    const done = tasks.filter(t => t.done)
    const total = tasks.length

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    const weeklyData = ['2', '3', '1', '4', '2', '0', done.length]

    return(
        <div className="page">
            <h2 className="page-title">Current Progress of your tasks</h2>
            <p className="page-sub">Keep Going! Your dreams are way closer than you think</p>

            {/* Weekly Summary */}
            <div className="progress-card">
                <div className="progress-card-title">Weekly Summary</div>
                <div className="weekly-bar-chart">
                    {days.map((day, i)=> (
                        <div key={day} className="bar-col">
                            <div
                            className="bar"
                            style={{ height: `${weeklyData[i] * 20}px` }}
                            ></div>
                            <span className="bar-label">{day}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Streak History */}
            <div className="progress-card">
                <div className="progress-card-title">Streak History</div>
                <div className="streak-row">
                    {days.map((day, i )=> (
                        <div key={day} className={`streak-dot ${weeklyData[i] > 0 ? 'active' : ''}`}>
                    <span className="streak-day">{day}</span>
                    </div>
                    ))}
                </div>
            </div>

            {/* Tasks Completed */}
            <div className="progress-card">
                <div className="progress-card-title">Tasks Completed</div>
                <div className="tasks-summary">
                    <div className="tasks-summary-number">{done.length}</div>
                    <div className="tasks-summary-label">out of {total} tasks done today</div>
                </div>
                {done.length === 0 &&(
                    <p className="progress-empty">No completed tasks yet — you got this! 💪</p>
                )}
                {done.map(task => (
                    <div key={task.id} className="completed-task">
                    ✅ {task.name} <span className="task-tag">{task.tag}</span>
                </div>
                ))}
            </div>
        </div>
    )

} 

export default Progress