import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";
import "../../styles/navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown(false);
  };

  // Scroll background change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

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

        {/* Logo */}
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src="/images/logo.png" alt="Globtax Accounting LLP" />
        </Link>

        {/* Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" onClick={closeMenu}>Home</NavLink>

          <NavLink to="/about" onClick={closeMenu}>About</NavLink>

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
              <NavLink to="/services" onClick={closeMenu}>
                All Services
              </NavLink>
              <NavLink to="/services#registration" onClick={closeMenu}>
                Company Registration
              </NavLink>
              <NavLink to="/services#gst" onClick={closeMenu}>
                GST Advisory
              </NavLink>
              <NavLink to="/services#tax" onClick={closeMenu}>
                Income Tax
              </NavLink>
              <NavLink to="/services#accounting" onClick={closeMenu}>
                Accounting
              </NavLink>
            </div>
          </div>

          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          <Link to="/contact" className="cta-btn" onClick={closeMenu}>
            Get Consultation
          </Link>

        </nav>

        {/* Mobile Menu Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </motion.header>
  );
};

export default Navbar;