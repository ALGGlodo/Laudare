import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className = "navbar">
            <span className="navbar-logo">Laudare</span>
            <div className="navbar-links">
                <Link to="/">Planner</Link>
                <Link to="/progress">Progress</Link>
                <Link to="/profile">Profile</Link>
            </div>
        </nav>
    )
}

export default Navbar