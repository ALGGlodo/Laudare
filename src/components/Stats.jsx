import { Flame, CheckCircle, Star } from 'lucide-react'

function Stats({tasksDone, tasksTotal, streak, sessions}) {
    return (
    <div className="stats-row">
        <div className="stat-card">
            <Flame size={24} color="#E84B12" />
            <div className="stat-value">{streak}</div>
            <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
            <CheckCircle size={24} color="#E84B12" />
            <div className="stat-value">
                {tasksTotal === 0 ? '—' : `${tasksDone}/${tasksTotal}`}
            </div>
            <div className="stat-label">Tasks Today</div>
            </div>
            <div className="stat-card">
                <Star size={24} color="#E84B12" />
                <div className="stat-value">{sessions}</div>
                <div className="stat-label">Total Sessions</div>
            </div>
        </div>
    )
}

export default Stats