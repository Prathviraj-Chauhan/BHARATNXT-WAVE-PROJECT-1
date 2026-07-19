import "./SiteFooter.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaArrowRight,
} from "react-icons/fa";

function SiteFooter() {
  return (
    <footer className="site-footer">

      {/* Background Blur */}

      <div className="footer-glow footer-glow-1"></div>
      <div className="footer-glow footer-glow-2"></div>

      <div className="footer-container">

        {/* ================= LEFT ================= */}

        <div className="footer-column footer-brand">

          <span className="footer-badge">
            Government Scheme Assistant
          </span>

          <h2>
            Helping Citizens Discover
            <span> Government Benefits.</span>
          </h2>

          <p>
            Our AI-powered platform helps users discover
            relevant government schemes, understand eligibility,
            and navigate the application process with confidence.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

          </div>

        </div>

        {/* ================= LINKS ================= */}

        <div className="footer-column">

          <h3>
            Quick Links
          </h3>

          <ul>

            <li>
              <a href="/">
                <FaArrowRight />
                Home
              </a>
            </li>

            <li>
              <a href="/chatbot">
                <FaArrowRight />
                AI Chatbot
              </a>
            </li>

            <li>
              <a href="/contact">
                <FaArrowRight />
                Contact
              </a>
            </li>

          </ul>

        </div>

        {/* ================= RESOURCES ================= */}

        <div className="footer-column">

          <h3>
            Resources
          </h3>

          <ul>

            <li>
              <a href="#">
                <FaArrowRight />
                Government Schemes
              </a>
            </li>

            <li>
              <a href="#">
                <FaArrowRight />
                Eligibility Guide
              </a>
            </li>

            <li>
              <a href="#">
                <FaArrowRight />
                FAQs
              </a>
            </li>

          </ul>

        </div>

        {/* ================= CONTACT ================= */}

        <div className="footer-column">

          <h3>
            Contact
          </h3>

          <div className="contact-item">

            <FaEnvelope />

            <span>
              info@bharatnxtwave.com
            </span>

          </div>

          <div className="contact-item">

            <FaPhoneAlt />

            <span>
              +91 7906032374
            </span>

          </div>

          <div className="contact-item">

            <FaMapMarkerAlt />

            <span>
             sec-63 - Noida, India
            </span>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM ================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Government Scheme Assistant.
          All Rights Reserved.
        </p>

        <div className="footer-bottom-links">

          <a href="#">
            Privacy Policy
          </a>

          <a href="#">
            Terms of Service
          </a>

        </div>

      </div>

    </footer>
  );
}

export default SiteFooter;