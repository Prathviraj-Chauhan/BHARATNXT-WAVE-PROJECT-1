import { useState } from "react";
import "./App.css";

import HomePage from "./components/HomePage/HomePage";
import ChatbotPage from "./components/ChatbotPage/ChatbotPage";
import ContactPage from "./components/ContactPage/ContactPage";
import SiteFooter from "./components/SiteFooter/SiteFooter";

import {
  FaLandmark,
  FaHome,
  FaRobot,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <main className="app-shell">

      {/* ================= HEADER ================= */}

      <header className="site-header">

        <div className="header-container">

          {/* LOGO */}

          <div
            className="site-brand"
            onClick={() => setActivePage("home")}
          >

            <div className="brand-icon">
              <FaLandmark />
            </div>

            <div>

              <h2 className="site-brand-name">
                SchemeFinder AI
              </h2>

              <p className="site-title">
                AI Powered Government Scheme Assistant
              </p>

            </div>

          </div>

          {/* NAVIGATION */}

          <nav className="site-nav">

            <button
              className={`site-nav-button ${
                activePage === "home" ? "is-active" : ""
              }`}
              onClick={() => setActivePage("home")}
            >
              <FaHome />
              <span>Home</span>
            </button>

            <button
              className={`site-nav-button ${
                activePage === "chatbot" ? "is-active" : ""
              }`}
              onClick={() => setActivePage("chatbot")}
            >
              <FaRobot />
              <span>Chatbot</span>
            </button>

            <button
              className={`site-nav-button ${
                activePage === "contact" ? "is-active" : ""
              }`}
              onClick={() => setActivePage("contact")}
            >
              <FaEnvelope />
              <span>Contact</span>
            </button>

          </nav>

          {/* CTA BUTTON */}

          <button
            className="header-cta"
            onClick={() => setActivePage("chatbot")}
          >

            Get Started

            <FaArrowRight />

          </button>

        </div>

      </header>

      {/* ================= PAGE CONTENT ================= */}

      <div className="app-content">

        {activePage === "home" && <HomePage />}

        {activePage === "chatbot" && <ChatbotPage />}

        {activePage === "contact" && <ContactPage />}

      </div>

      {/* ================= FOOTER ================= */}

      <SiteFooter />

    </main>
  );
}

export default App;