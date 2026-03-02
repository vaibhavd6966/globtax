import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../../styles/home.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Globtax Accounting LLP
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          15+ Years of Trusted Financial & Compliance Excellence
        </motion.p>

        <Link to="/appointment" className="hero-btn">
          Book Consultation
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;