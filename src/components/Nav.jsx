import { Link } from "react-router-dom";
import logo from "../assets/Logo.svg";

export default function Nav() {
  return (
    <nav className="navbar">
      <Link to="/">
        <img src={logo} alt="Little Lemon Logo" className="logo" />
      </Link>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/menu">Menu</Link>
        </li>
        <li>
          <Link to="/booking">Reservations</Link>
        </li>
        <li>
          <Link to="/order">Order Online</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
}
