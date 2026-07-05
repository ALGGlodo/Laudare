import { useState } from 'react';

function Profile({tasks}) {
    const [name, setName] = useState('Your Name');
    const [course, setCourse] = useState('Your Course & Yr');
    const [editing, setEditing] = useState(false);

    const totalDone = tasks.filter(t => t.done).length;

    return (
        <div className="page">
            <h2 className="page title">Profile</h2>
            <p className="page-sub">Your Personal Details</p>

            <div className="progress-card">
                <div className="profile-avatar">🎓</div>
                
                {editing ? (
                    <div className="profile-edit">
                        <input
                            className = "planner-input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                        />
                        <input
                           className = "planner-input"
                           value = {course}
                           onChange = {e => setCourse(e.target.value)}
                           placeholder = "Enter your course & year"
                        />
                        <button className="hero-cta" onClick={() => setEditing(false)}>Save</button>
                    </div>

                ) : (
                    <div className="profile-view">
                        <div className="profile-name">{name}</div>
                        <div className="profile-course">{course}</div>
                        <button className="planner-add-btn" onClick={() => setEditing(true)}>Edit</button>
                    </div>
                )}
            </div>
            <div className="progress-card">
                <div className="progress-card-title">Achievements</div>
                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-value">{totalDone}</div>
                    <div className="stat-label">Total tasks completed</div>
                </div>
            </div>

        </div>
    )
}

export default Profile