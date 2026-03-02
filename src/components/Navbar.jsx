import { Link } from "react-scroll";
import logo from "../assets/logo.png";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="navbar">

      {/* Logo */}
      <a href="/" className="logo">
        <img src={logo} alt="Anukul Logo" />
      </a>

      {/* Navigation */}
      <ul className="nav-links">
        <li>
          <Link to="home" smooth duration={500} offset={-70} spy activeClass="active-link">
            Home
          </Link>
        </li>

        <li>
          <Link to="experience" smooth duration={500} offset={-70} spy activeClass="active-link">
            Experience
          </Link>
        </li>

        <li>
          <Link to="projects" smooth duration={500} offset={-70} spy activeClass="active-link">
            Projects
          </Link>
        </li>

        <li>
          <Link to="whatido" smooth duration={500} offset={-70} spy activeClass="active-link">
            Skills
          </Link>
        </li>

        <li>
          <Link to="contact" smooth duration={500} offset={-70} spy activeClass="active-link">
            Contact
          </Link>
        </li>
      </ul>

      {/* THEME TOGGLE */}
      <div
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        <div className={`toggle-circle ${darkMode ? "active" : ""}`} />
      </div>

    </nav>
  );
};

export default Navbar;