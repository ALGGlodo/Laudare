import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className = "navBar">
            <span className="navbar-logo">Laudare</span>
            <div className="navbar-links">
                <a href="#">Planner</a>
                <a href="#">Progress</a>
                <a href="#">Profile</a>
            </div>
        </nav>
    )
}

export default Navbar