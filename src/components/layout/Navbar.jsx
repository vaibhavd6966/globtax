import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";
import "../../styles/navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setMobileDropdown(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <motion.header
      className={`navbar ${scrolled ? "scrolled" : ""} ${
        isHome && !scrolled ? "transparent" : ""
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-container">
        <div className="logo">
          <Link to="/">CA Firm</Link>
        </div>

        <nav className={`nav-menu ${isOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          {/* Services Dropdown */}
          <div className="dropdown">
            <div
              className="dropdown-toggle"
              onClick={() => setMobileDropdown(!mobileDropdown)}
            >
              Services
              <FaChevronDown
                className={`chevron ${mobileDropdown ? "rotate" : ""}`}
              />
            </div>

            <div
              className={`dropdown-menu ${
                mobileDropdown ? "mobile-show" : ""
              }`}
            >
              <NavLink to="/services/taxation" onClick={closeMenu}>
                Taxation
              </NavLink>
              <NavLink to="/services/gst" onClick={closeMenu}>
                GST Filing
              </NavLink>
              <NavLink to="/services/audit" onClick={closeMenu}>
                Audit & Assurance
              </NavLink>
              <NavLink to="/services/registration" onClick={closeMenu}>
                Company Registration
              </NavLink>
            </div>
          </div>

          <NavLink to="/clients" onClick={closeMenu}>
            Clients
          </NavLink>

          <NavLink to="/blog" onClick={closeMenu}>
            Blog
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <NavLink
            to="/appointment"
            className="cta-btn"
            onClick={closeMenu}
          >
            Book Consultation
          </NavLink>
        </nav>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;