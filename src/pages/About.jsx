import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/about.css";

const About = () => {
  return (
    <>
      <Navbar />

      {/* Banner */}
      <section className="about-banner">
        <h1>About Globtax Accounting LLP</h1>
        <p>
          Delivering Excellence in Taxation, Compliance & Financial Advisory for 15+ Years
        </p>
      </section>

      {/* Firm Overview */}
      <section className="about-overview">
        <div className="container">
          <h2>Who We Are</h2>

          <p>
            Globtax Accounting LLP is a professionally managed firm providing
            comprehensive taxation, regulatory, and financial advisory services.
            With over 15 years of experience and 1000+ satisfied clients,
            we have built a strong reputation for reliability, accuracy,
            and regulatory excellence.
          </p>

          <p>
            We specialize in company registration, GST advisory, income tax compliance,
            audit services, accounting outsourcing, and business setup advisory,
            serving individuals, startups, SMEs, and corporate entities across India.
          </p>
        </div>
      </section>

      {/* Core Service Expertise */}
      {/* Core Service Expertise */}
<section className="about-services">
  <div className="container">
    <h2>Our Core Service Expertise</h2>

    <div className="services-grid">

      <div className="service-box">
        <h3>Company Registration</h3>
        <ul>
          <li>Private Limited / OPC / LLP Registration</li>
          <li>Partnership Firm Registration</li>
          <li>DIN / DPIN Registration</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Business Setup in India</h3>
        <ul>
          <li>Indian Subsidiary Registration</li>
          <li>MSME Registration</li>
          <li>Shop Act (Gumasta) License</li>
          <li>IEC Registration</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>GST Advisory & Compliance</h3>
        <ul>
          <li>GST Registration & Amendments</li>
          <li>GST Returns (GSTR 1, 3B, 9, etc.)</li>
          <li>GST Refund & Representation</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Income Tax & TDS</h3>
        <ul>
          <li>ITR Filing (Individuals, Firms, Companies)</li>
          <li>TDS Compliance & Returns</li>
          <li>Advance Tax Computation</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>ROC & LLP Compliance</h3>
        <ul>
          <li>Annual ROC Filings (MGT-7, AOC-4)</li>
          <li>LLP Filings (Form 8, Form 11)</li>
          <li>Director & Capital Changes</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Accounting & Bookkeeping</h3>
        <ul>
          <li>Account Outsourcing</li>
          <li>Invoice & Entry Management</li>
          <li>P&L & Balance Sheet Finalization</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Financial Advisory</h3>
        <ul>
          <li>Tax Investment Advisory</li>
          <li>Financial Planning</li>
          <li>Capital Structuring</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Licensing & Registrations</h3>
        <ul>
          <li>FSSAI Registration / License</li>
          <li>Trade License</li>
          <li>Drug License</li>
          <li>Labor License</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Regulatory Representation</h3>
        <ul>
          <li>GST Assessments & Appeals</li>
          <li>Income Tax Notices</li>
          <li>Regulatory Authority Representation</li>
        </ul>
      </div>

      <div className="service-box">
        <h3>Certification Services</h3>
        <ul>
          <li>Net Worth Certificates</li>
          <li>Turnover & Capital Statements</li>
          <li>Financial Certifications</li>
        </ul>
      </div>

    </div>
  </div>
</section>
      {/* Why Choose Us */}
      <section className="why-section">
        <div className="container">
          <h2>Why Choose Globtax?</h2>

          <div className="why-grid">
            <div className="why-card">
              <h3>15+ Years of Industry Experience</h3>
              <p>Extensive domain expertise across taxation and compliance.</p>
            </div>

            <div className="why-card">
              <h3>1000+ Clients Served</h3>
              <p>Trusted partnerships built on professionalism and integrity.</p>
            </div>

            <div className="why-card">
              <h3>Comprehensive Solutions</h3>
              <p>End-to-end financial, regulatory, and advisory services.</p>
            </div>

            <div className="why-card">
              <h3>Regulatory Representation</h3>
              <p>Strong experience in handling assessments and appeals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Partner With a Firm That Prioritizes Compliance & Growth</h2>
        <a href="/contact" className="about-btn">
          Contact Us
        </a>
      </section>

      <Footer />
    </>
  );
};

export default About;