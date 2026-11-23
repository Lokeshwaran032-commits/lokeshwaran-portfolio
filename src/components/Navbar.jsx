
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Expertise", path: "/skills" },
  { label: "Experience", path: "/experience" },
  { label: "Education", path: "/education" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">

        {/* Brand identity */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-monogram">
  <span className="monogram-l">L</span>
  <span className="monogram-p">P</span>
  <span className="monogram-dot"></span>
</span>

          <span className="brand-name">
            LOKESHWARAN
            <small>SOFTWARE ENGINEER / 2027</small>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="navbar-center">
          <div className="navbar-links">
            {navigationLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "active" : ""}`
                }
              >
                <span className="nav-index">
                  0{index + 1}
                </span>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Desktop right-side actions */}
        <div className="navbar-actions">
          <div className="availability">
            <span className="availability-dot"></span>
            <span>OPEN TO OPPORTUNITIES</span>
          </div>

          <Link to="/resume" className="navbar-resume">
            <span className="navbar-resume-icon">
              <ArrowUpRight size={17} />
            </span>
            <span>VIEW MY RESUME</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`mobile-navigation ${menuOpen ? "open" : ""}`}
        >
          <div className="mobile-navigation-heading">
            <span>EXPLORE</span>
            <span>MENU / 2026</span>
          </div>

          {navigationLinks.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="mobile-nav-index">
                0{index + 1}
              </span>

              <span>{link.label}</span>

              <ArrowUpRight size={17} />
            </NavLink>
          ))}

          <Link
            to="/resume"
            className="mobile-resume"
            onClick={closeMenu}
          >
            <span className="navbar-resume-icon">
              <ArrowUpRight size={17} />
            </span>

            <span>VIEW MY RESUME</span>

            <ArrowUpRight size={15} />
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
