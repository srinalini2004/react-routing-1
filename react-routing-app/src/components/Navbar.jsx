import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">React Router</h2>
      <div className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/aboutus">About Us</NavLink>
        <NavLink to="/todos">Todos</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
