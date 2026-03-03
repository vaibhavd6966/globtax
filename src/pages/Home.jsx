import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/home.css";
import { Link } from "react-router-dom";
import Contact from "./Contact";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Globtax Accounting LLP</h1>
          <p>
            15+ Years of Excellence in Taxation, Compliance & Financial Advisory
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="primary-btn">
              Get Consultation
            </Link>
            <Link to="/services" className="secondary-btn">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat">
          <h2>15+</h2>
          <p>Years Experience</p>
        </div>
        <div className="stat">
          <h2>1000+</h2>
          <p>Clients Served</p>
        </div>
        <div className="stat">
          <h2>10+</h2>
          <p>Core Service Categories</p>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about">
        <div className="container">
          <h2>Trusted Financial & Compliance Experts</h2>
          <p>
            Globtax Accounting LLP provides end-to-end taxation, GST advisory,
            company registration, accounting, and regulatory compliance services.
            Our firm has successfully served startups, SMEs, and corporates
            across India with precision and professionalism.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <div className="container">
          <h2>Our Services</h2>

          <div className="services-grid">

            <div className="service-card">Company Registration</div>
            <div className="service-card">Business Setup in India</div>
            <div className="service-card">GST Advisory & Compliance</div>
            <div className="service-card">Income Tax & TDS</div>
            <div className="service-card">ROC & LLP Compliance</div>
            <div className="service-card">Accounting & Bookkeeping</div>
            <div className="service-card">Financial Advisory</div>
            <div className="service-card">Licensing & Registrations</div>
            <div className="service-card">Regulatory Representation</div>
            <div className="service-card">Certification Services</div>

          </div>

          <Link to="/services" className="view-services-btn">
            View Detailed Services
          </Link>
        </div>
      </section>


{/* INDUSTRIES WE SERVE */}
<section className="industries">
  <div className="container">
    <h2>Industries We Serve</h2>

    <div className="industries-grid">

      <div className="industry-card it">
        <div className="overlay"></div>
        <h3>Information Technology</h3>
      </div>

      <div className="industry-card pharma">
        <div className="overlay"></div>
        <h3>Pharmaceuticals & Healthcare</h3>
      </div>

      <div className="industry-card engineering">
        <div className="overlay"></div>
        <h3>Engineering & Infra Services</h3>
      </div>

      <div className="industry-card education">
        <div className="overlay"></div>
        <h3>Education Sector</h3>
      </div>

      <div className="industry-card banking">
        <div className="overlay"></div>
        <h3>Banking & Financial Services</h3>
      </div>

      <div className="industry-card import">
        <div className="overlay"></div>
        <h3>Import & Export</h3>
      </div>

      <div className="industry-card ecommerce">
        <div className="overlay"></div>
        <h3>E-Commerce & Retail</h3>
      </div>

      <div className="industry-card realestate">
        <div className="overlay"></div>
        <h3>Real Estate</h3>
      </div>

      <div className="industry-card marine">
        <div className="overlay"></div>
        <h3>Vessels & Marine</h3>
      </div>

      <div className="industry-card logistics">
        <div className="overlay"></div>
        <h3>Logistics Services</h3>
      </div>

      <div className="industry-card automobile">
        <div className="overlay"></div>
        <h3>Automobiles Industry</h3>
      </div>

      <div className="industry-card media">
        <div className="overlay"></div>
        <h3>Media & Entertainment</h3>
      </div>

      <div className="industry-card manufacturing">
        <div className="overlay"></div>
        <h3>Manufacturing & Trading</h3>
      </div>

      <div className="industry-card ngo">
        <div className="overlay"></div>
        <h3>Non Profit Organisation</h3>
      </div>

      <div className="industry-card chemical">
        <div className="overlay"></div>
        <h3>Chemical Sector</h3>
      </div>

      <div className="industry-card hni">
        <div className="overlay"></div>
        <h3>HNI Services</h3>
      </div>

      <div className="industry-card nri">
        <div className="overlay"></div>
        <h3>NRI Client Advisory</h3>
      </div>

      <div className="industry-card individual">
        <div className="overlay"></div>
        <h3>Individual Tax Advisory</h3>
      </div>

      <div className="industry-card self">
        <div className="overlay"></div>
        <h3>Self Employed Professionals</h3>
      </div>

      <div className="industry-card msme">
        <div className="overlay"></div>
        <h3>MSME Business</h3>
      </div>

    </div>
  </div>
</section>


      {/* WHY CHOOSE US */}
      <section className="why-home">
        <div className="container">
          <h2>Why Choose Globtax?</h2>

          <div className="why-grid">
            <div className="why-card">
              <h3>Experienced Professionals</h3>
              <p>15+ years of industry knowledge and compliance expertise.</p>
            </div>

            <div className="why-card">
              <h3>1000+ Clients</h3>
              <p>Trusted by businesses across various industries.</p>
            </div>

            <div className="why-card">
              <h3>Comprehensive Solutions</h3>
              <p>All taxation and compliance services under one roof.</p>
            </div>

            <div className="why-card">
              <h3>Transparent & Reliable</h3>
              <p>Accurate filings, timely updates, and professional handling.</p>
            </div>
          </div>
        </div>
      </section>
{/* REVIEWS SECTION */}
<section className="reviews">
  <div className="reviews-overlay"></div>

  <div className="container reviews-content">
    <p className="review-subtitle">REVIEWS</p>
    <h2>What Our Clients Say</h2>

    <div className="reviews-grid">

      <div className="review-card">
        <div className="review-avatar"></div>
        <p>
          Globtax Accounting LLP has been a game-changer for our business.
          Their proactive compliance management and financial guidance have
          streamlined our operations and improved decision-making.
        </p>
        <h4>Pradeep D.</h4>
        <span>Director – Maritime Services Pvt Ltd</span>
      </div>

      <div className="review-card">
        <div className="review-avatar"></div>
        <p>
          We have worked with Globtax for several years. Their GST advisory
          and regulatory compliance support is highly professional, timely,
          and accurate. A trusted partner for our corporate needs.
        </p>
        <h4>Pratap D.</h4>
        <span>Director – Utilities Private Limited</span>
      </div>

      <div className="review-card">
        <div className="review-avatar"></div>
        <p>
          Their expertise in taxation and financial planning has helped us
          navigate complex compliance matters with confidence. Reliable,
          knowledgeable, and always available for support.
        </p>
        <h4>Prachi P.</h4>
        <span>Director – Web Services Pvt Ltd</span>
      </div>

    </div>
  </div>
</section>
      {/* FINAL CTA */}
      <section className="home-cta">
        <h2>Let’s Simplify Your Compliance & Financial Growth</h2>
        <Link to="/contact" className="primary-btn">
          Contact Us Today
        </Link>
      </section>
      <Contact/>
      <Footer />
    </>
  );
};

export default Home;