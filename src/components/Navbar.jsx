import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode })  {
  return (
    <nav className="navbar">

      <div className="logo">
        ❤️ Blood Donor
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/become-donor">Become Donor</Link>
        </li>

        <li>
          <Link to="/find-blood">Find Blood</Link>
        </li>

        <li>
         <Link to="/requests">Emergency Requests</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/faq">FAQ</Link>
        </li>

      </ul>

      <div className="nav-buttons">

  <Link to="/login">
    <button className="login-btn">
      Login
    </button>
  </Link>

  <Link to="/register">
    <button className="register-btn">
      Register
    </button>
  </Link>
<button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️" : "🌙"}
</button>
</div>
    </nav>
  );
}

export default Navbar;