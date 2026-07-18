import "./HomePage.css";
import ChatbotPage from "../ChatbotPage/ChatbotPage";
import { useState } from "react";


import {
  FaArrowRight,
  FaCheckCircle,
  FaFileAlt,
  FaMoneyBillWave,
  FaRobot,
  FaSearch,
  FaUsers,
} from "react-icons/fa";

function HomePage() {
   const [activePage, setActivePage] = useState("home");

  return (

    
    <section className="home-page">
      {/* Hero Section */}

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Smart Government Scheme Assistant</span>

          <h1 className="hero-title">
            Discover the Right
            <span> Government Scheme </span>
            for Every Need
          </h1>

          <p className="hero-description">
            Find government schemes, grants, subsidies, and funding
            opportunities with ease. Our intelligent assistant helps users
            understand eligibility, compare benefits, and take the next step
            with confidence.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              <a href="#chatbot-page">Explore Schemes</a>
              <FaArrowRight />
            </button>

            <button className="secondary-btn">   <a href="#services-section"> Learn More   </a></button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <h2>500+</h2>
            <p>Government Schemes</p>
          </div>

          <div className="stat-card">
            <h2>98%</h2>
            <p>Recommendation Accuracy</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>Smart Assistance</p>
          </div>

          <div className="stat-card">
            <h2>1000+</h2>
            <p>Citizens Assisted</p>
          </div>
        </div>
      </section>

      {/* Features */}

      <section className="services-section" id="services-section">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Everything You Need in One Place</h2>
          <p>
            Get personalized recommendations and guidance for government schemes
            in a simple and user-friendly experience.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon">
              <FaSearch />
            </div>

            <h3>Scheme Matching</h3>

            <p>
              Quickly discover the most relevant schemes based on your
              requirements and eligibility.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaMoneyBillWave />
            </div>

            <h3>Funding Guidance</h3>

            <p>
              Understand grants, loans, subsidies, and financial support in
              clear and simple language.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaFileAlt />
            </div>

            <h3>Document Assistance</h3>

            <p>
              Know exactly which documents are required before beginning your
              application.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaRobot />
            </div>

            <h3>AI Recommendations</h3>

            <p>
              Receive intelligent suggestions tailored specifically to your
              profile and objectives.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaUsers />
            </div>

            <h3>Citizen Friendly</h3>

            <p>
              Designed for everyone with easy navigation and simple language
              that anyone can understand.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaCheckCircle />
            </div>

            <h3>Eligibility Check</h3>

            <p>
              Instantly verify whether you qualify before investing time in an
              application.
            </p>
          </article>
        </div>
      </section>

      {/* How It Works */}

      <section className="workflow-section">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Simple Process</h2>
        </div>

        <div className="workflow-grid">
          <div className="workflow-card">
            <div className="step-number">01</div>

            <h3>Describe Your Need</h3>

            <p>
              Tell the assistant what kind of support or scheme you're looking
              for.
            </p>
          </div>

          <div className="workflow-card">
            <div className="step-number">02</div>

            <h3>Smart Analysis</h3>

            <p>
              The chatbot analyzes your requirements and identifies suitable
              government schemes.
            </p>
          </div>

          <div className="workflow-card">
            <div className="step-number">03</div>

            <h3>Get Recommendations</h3>

            <p>
              View matching schemes along with eligibility, benefits, and
              funding details.
            </p>
          </div>

          <div className="workflow-card">
            <div className="step-number">04</div>

            <h3>Apply with Confidence</h3>

            <p>Prepare your documents and proceed with complete clarity.</p>
          </div>
        </div>
      </section>

      {/* Why Choose */}

      <section className="why-section">
        <div className="why-left">
          <span>WHY CHOOSE US</span>

          <h2>Making Government Support Easier to Understand</h2>

          <p>
            We simplify complex government schemes into easy-to-understand
            recommendations so users can make informed decisions without
            confusion.
          </p>

          <ul>
            <li>Personalized recommendations</li>
            <li>Simple language</li>
            <li>Quick eligibility guidance</li>
            <li>Clear next steps</li>
          </ul>
        </div>

        <div className="why-right">
          <div className="highlight-card">
            <h3>Trusted Digital Assistant</h3>

            <p>
              Helping users connect with the right government opportunities
              faster and more efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="cta-section">
        <h2>Ready to Find the Right Scheme?</h2>

        <p>
          Start exploring government schemes and funding opportunities tailored
          to your needs.
        </p>

        <button className="primary-btn">
          Get Started
          <FaArrowRight />
        </button>
      </section>
    </section>
  );
}

export default HomePage;
