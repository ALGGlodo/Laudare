function Stats ({tasksDone, tasksTotal, streak, sessions}) {
    return (
        <div className="stats-row">
            <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-value">{streak}</div>
                <div className="stat-label">Day Streak</div>
            </div>
            <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-value">{tasksDone}/{tasksTotal}</div>
                <div className="stat-label">Tasks Today</div>
            </div>
            <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-value">{sessions}</div>
                <div className="stat-label">Total Sessions</div>
            </div>
        </div>
    )
}

export default Stats