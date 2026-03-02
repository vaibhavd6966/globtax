import { Link } from "react-router-dom";

const ServicesPreview = () => {
  return (
    <section className="services-preview">
      <h2>Our Core Services</h2>

      <div className="services-grid">
        <div className="service-card">
          <h3>Taxation</h3>
          <p>Comprehensive income tax planning & compliance.</p>
        </div>

        <div className="service-card">
          <h3>GST Filing</h3>
          <p>Accurate GST registration and filing services.</p>
        </div>

        <div className="service-card">
          <h3>Audit & Assurance</h3>
          <p>Reliable financial audit & statutory compliance.</p>
        </div>

        <div className="service-card">
          <h3>Company Registration</h3>
          <p>End-to-end business incorporation support.</p>
        </div>
      </div>

      <Link to="/services" className="view-all-btn">
        View All Services
      </Link>
    </section>
  );
};

export default ServicesPreview;