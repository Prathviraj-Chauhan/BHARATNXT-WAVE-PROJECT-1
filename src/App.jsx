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
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePageChange = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <main className="app-shell">

      {/* ================= HEADER ================= */}

      <header className="site-header">

        <div className="header-container">

          {/* LOGO */}

          <div
            className="site-brand"
            onClick={() => handlePageChange("home")}
            role="button"
            tabIndex={0}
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

          <div className="site-nav">
            <button
              className="site-menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Open page menu"
            >
              <span className="menu-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="menu-label">Menu</span>
            </button>

            {menuOpen && (
              <div className="site-menu-dropdown" role="menu" aria-label="Page menu">
                <button
                  className={`site-menu-item ${
                    activePage === "home" ? "is-active" : ""
                  }`}
                  onClick={() => handlePageChange("home")}
                >
                  <FaHome />
                  <span>Home</span>
                </button>

                <button
                  className={`site-menu-item ${
                    activePage === "chatbot" ? "is-active" : ""
                  }`}
                  onClick={() => handlePageChange("chatbot")}
                >
                  <FaRobot />
                  <span>Chatbot</span>
                </button>

                <button
                  className={`site-menu-item ${
                    activePage === "contact" ? "is-active" : ""
                  }`}
                  onClick={() => handlePageChange("contact")}
                >
                  <FaEnvelope />
                  <span>Contact</span>
                </button>
              </div>

              
              
            )}
            
          </div>

          {/* CTA BUTTON */}

           <button
            className="header-cta"
            onClick={() => handlePageChange("chatbot")}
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