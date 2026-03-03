import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/contact.css";

const Contact = () => {
  return (
    <>
      <Navbar />

      {/* Banner */}
      <section className="contact-banner">
        <h1>Contact Us</h1>
        <p>Let’s Discuss Your Compliance & Financial Needs</p>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container contact-container">

          {/* Left Info */}
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              Reach out to Globtax Accounting LLP for professional taxation,
              compliance, and financial advisory services.
            </p>

            <div className="info-box">
              <h4>Office Address</h4>
              <p>Shop No 30, Plot No 8, 9, 10, Mahavir Varsha CHS, Sector 6, Ghansoli, Navi Mumbai, Maharashtra, India 400 701</p>
            </div>

            <div className="info-box">
              <h4>Email</h4>
              <p>info@globtaxaccounting.com</p>
            </div>

            <div className="info-box">
              <h4>Phone</h4>
              <p>+91 73043 68111</p>
            </div>

            <div className="info-box">
              <h4>Working Hours</h4>
              <p>Mon - Sat : 10:00 AM – 6:30 PM</p>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact-form">
            <form>
              <div className="form-group">
                <input type="text" placeholder="Full Name" required />
              </div>

              <div className="form-group">
                <input type="email" placeholder="Email Address" required />
              </div>

              <div className="form-group">
                <input type="tel" placeholder="Phone Number" />
              </div>

              <div className="form-group">
                <select required>
                  <option value="">Select Service</option>
                  <option>Company Registration</option>
                  <option>GST Advisory</option>
                  <option>Income Tax</option>
                  <option>Accounting & Bookkeeping</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>

              <button type="submit" className="primary-btn">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
};

export default Contact;