import "./ContactPage.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaRobot,
  FaQuestionCircle,
  FaChevronRight,
} from "react-icons/fa";

function ContactPage() {
  return (
    <section className="contact-page">

      {/* HERO */}

      <div className="contact-hero">

        <span className="contact-badge">
          Contact & Support
        </span>

        <h1>
          We're Here To
          <span> Help You</span>
        </h1>

        <p>
          Have questions about government schemes,
          chatbot recommendations, eligibility,
          or application steps? Our support team
          is always ready to assist you.
        </p>

      </div>

      {/* MAIN GRID */}

      <div className="contact-layout">

        {/* LEFT SIDE */}

        <div className="contact-information">

          <div className="info-card">

            <FaEnvelope className="info-icon"/>

            <h3>Email Support</h3>

            <p>
              support@govassistant.com
            </p>

          </div>

          <div className="info-card">

            <FaPhoneAlt className="info-icon"/>

            <h3>Call Us</h3>

            <p>
              +91 98765 43210
            </p>

          </div>

          <div className="info-card">

            <FaMapMarkerAlt className="info-icon"/>

            <h3>Office</h3>

            <p>
              New Delhi, India
            </p>

          </div>

          <div className="info-card">

            <FaClock className="info-icon"/>

            <h3>Working Hours</h3>

            <p>
              Monday - Friday
              <br/>
              9:00 AM - 6:00 PM
            </p>

          </div>

        </div>

        {/* CONTACT FORM */}

        <div className="contact-form-card">

          <h2>
            Send us a Message
          </h2>

          <p>
            Fill in the details below and our team
            will get back to you shortly.
          </p>

          <div className="contact-field">

            <label>
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
            />

          </div>

          <div className="contact-field">

            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
            />

          </div>

          <div className="contact-field">

            <label>
              Subject
            </label>

            <input
              type="text"
              placeholder="Enter subject"
            />

          </div>

          <div className="contact-field">

            <label>
              Category
            </label>

            <select>

              <option>
                General Query
              </option>

              <option>
                Scheme Recommendation
              </option>

              <option>
                Technical Issue
              </option>

              <option>
                Feedback
              </option>

            </select>

          </div>

          <div className="contact-field">

            <label>
              Message
            </label>

            <textarea
              rows="6"
              placeholder="Write your message..."
            />

          </div>

          <button className="send-message-btn">

            Send Message

            <FaPaperPlane/>

          </button>

        </div>

      </div>

      {/* AI SUPPORT */}

      <section className="support-section">

        <div className="support-card">

          <div className="support-icon">

            <FaRobot/>

          </div>

          <div>

            <h2>
              Need an Instant Answer?
            </h2>

            <p>
              Chat with our AI Government Assistant
              and receive instant guidance on schemes,
              eligibility, and funding opportunities.
            </p>

          </div>

          <button>

            Open Chat

          </button>

        </div>

      </section>

      {/* FAQ */}

      <section className="faq-section">

        <div className="faq-heading">

          <span>
            Frequently Asked Questions
          </span>

          <h2>
            Popular Questions
          </h2>

        </div>

        <div className="faq-grid">

          <div className="faq-card">

            <FaQuestionCircle/>

            <h3>
              How do I find a scheme?
            </h3>

            <FaChevronRight/>

          </div>

          <div className="faq-card">

            <FaQuestionCircle/>

            <h3>
              How do I check eligibility?
            </h3>

            <FaChevronRight/>

          </div>

          <div className="faq-card">

            <FaQuestionCircle/>

            <h3>
              How can I report an issue?
            </h3>

            <FaChevronRight/>

          </div>

          <div className="faq-card">

            <FaQuestionCircle/>

            <h3>
              Which documents are required?
            </h3>

            <FaChevronRight/>

          </div>

        </div>

      </section>

    </section>
  );
}

export default ContactPage;