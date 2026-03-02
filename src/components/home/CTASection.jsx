import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="cta-section">
      <h2>Let’s Simplify Your Financial Journey</h2>
      <p>Partner with a firm that understands compliance and growth.</p>

      <Link to="/contact" className="cta-main-btn">
        Contact Us Today
      </Link>
    </section>
  );
};

export default CTASection;