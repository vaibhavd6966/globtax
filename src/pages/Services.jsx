import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../styles/services.css";

const Services = () => {
  return (
    <>
      <Navbar />

      {/* Banner */}
      <section className="services-banner">
        <h1>Our Professional Services</h1>
        <p>
          Comprehensive Taxation, Compliance & Financial Advisory Solutions
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-page">
        <div className="container">

          <div className="services-grid">

            <div className="service-card">
              <h3>Company Registration</h3>
              <p>Private Limited, LLP, Partnership & DIN Registration.</p>
            </div>

            <div className="service-card">
              <h3>Business Setup in India</h3>
              <p>MSME, IEC, Shop Act & Indian Subsidiary Setup.</p>
            </div>

            <div className="service-card">
              <h3>GST Advisory & Compliance</h3>
              <p>Registration, Returns, Refunds & Representation.</p>
            </div>

            <div className="service-card">
              <h3>Income Tax & TDS</h3>
              <p>ITR Filing, TDS Compliance & Advance Tax Planning.</p>
            </div>

            <div className="service-card">
              <h3>ROC & LLP Compliance</h3>
              <p>Annual Filings, Director Changes & Closures.</p>
            </div>

            <div className="service-card">
              <h3>Accounting & Bookkeeping</h3>
              <p>Outsourced Accounting & Financial Reporting.</p>
            </div>

            <div className="service-card">
              <h3>Financial Advisory</h3>
              <p>Tax Investment & Capital Structuring Advisory.</p>
            </div>

            <div className="service-card">
              <h3>Licensing & Registrations</h3>
              <p>FSSAI, Trade License, Drug License & Labor License.</p>
            </div>

            <div className="service-card">
              <h3>Regulatory Representation</h3>
              <p>GST & Income Tax Assessments and Appeals.</p>
            </div>

            <div className="service-card">
              <h3>Certification Services</h3>
              <p>Net Worth, Turnover & Capital Certifications.</p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>Need Expert Compliance & Financial Guidance?</h2>
        <a href="/contact" className="primary-btn">
          Contact Our Experts
        </a>
      </section>

      <Footer />
    </>
  );
};

export default Services;