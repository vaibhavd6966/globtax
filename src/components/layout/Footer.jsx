import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import "../../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container footer-container">

        {/* Column 1 - Logo & About */}
        <div className="footer-col">
          <img
            src="/images/logo.png"
            alt="Globtax Accounting LLP"
            className="footer-logo"
          />

          <p>
            Globtax Accounting LLP is a professionally managed firm offering
            taxation, compliance, and financial advisory services with over
            15+ years of industry experience.
          </p>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3 - Services */}
        <div className="footer-col">
          <h3>Our Services</h3>
          <ul>
            <li><Link to="/services">Company Registration</Link></li>
            <li><Link to="/services">GST Advisory</Link></li>
            <li><Link to="/services">Income Tax</Link></li>
            <li><Link to="/services">Accounting & Bookkeeping</Link></li>
            <li><Link to="/services">Certification Services</Link></li>
          </ul>
        </div>

        {/* Column 4 - Contact Info */}
        <div className="footer-col">
          <h3>Contact Info</h3>

          <p>Shop No 30, Plot No 8, 9, 10, Mahavir Varsha CHS, Sector 6, Ghansoli, Navi Mumbai, Maharashtra, India 400 701</p>
          <p>Email: info@globtaxaccounting.com</p>
          <p>Phone: +91 73043 68111</p>
          <p>Mon - Sat : 10 AM – 6:30 PM</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Globtax Accounting LLP. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;