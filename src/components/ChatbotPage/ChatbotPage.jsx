import "./ChatbotPage.css";

import {
  FaRobot,
  FaUserCircle,
  FaPaperPlane,
  FaPaperclip,
  FaMicrophone,
  FaBolt,
  FaCheckCircle,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

function ChatbotPage() {
  return (
    <section className="chatbot-page" id="chatbot-page">
      {/* HERO */}

      {/* <div className="chatbot-hero">
        <span className="chatbot-badge">AI Government Scheme Assistant</span>

        <h1>
          Smart Conversations.
          <span> Better Guidance.</span>
        </h1>

        <p>
          Ask questions about government schemes, funding opportunities, grants,
          eligibility, and required documents. The assistant provides quick,
          easy-to-understand guidance.
        </p>
      </div> */}

      {/* MAIN GRID */}

      <div className="chat-layout">
        {/* CHAT */}

        <div className="chat-window">
          {/* HEADER */}

          <div className="chat-header">
            <div className="chat-header-left">
              <div className="bot-avatar">
                <FaRobot />
              </div>

              <div>
                <h3>Scheme Assistant</h3>

                <span>
                  <span className="online-dot"></span>
                  Online
                </span>
              </div>
            </div>
          </div>

          {/* CHAT BODY */}

          <div className="chat-body">
            <div className="message bot">
              <div className="avatar">
                <FaRobot />
              </div>

              <div className="message-content">
                <span className="message-name">Assistant</span>

                <p>
                  👋 Hello! Welcome to the Government Scheme Assistant. How can
                  I help you today?
                </p>

                <small>09:30 AM</small>
              </div>
            </div>

            <div className="message user">
              <div className="message-content">
                <span className="message-name">You</span>

                <p>
                  I want to start a small business. Are there any government
                  schemes available?
                </p>

                <small>09:31 AM</small>
              </div>

              <div className="avatar user-avatar">
                <FaUserCircle />
              </div>
            </div>

            <div className="message bot">
              <div className="avatar">
                <FaRobot />
              </div>

              <div className="message-content">
                <span className="message-name">Assistant</span>

                <p>
                  Absolutely! Based on your goal, I can recommend startup
                  schemes, MSME funding, Mudra loans, and state government
                  initiatives.
                </p>

                <small>09:31 AM</small>
              </div>
            </div>

            {/* Typing */}

            <div className="typing-wrapper">
              <div className="avatar">
                <FaRobot />
              </div>

              <div className="typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>

          {/* QUICK PROMPTS */}

          <div className="suggestions">
            <button>Business Loan</button>

            <button>Education Scheme</button>

            <button>Farmer Support</button>

            <button>Women Entrepreneurs</button>
          </div>

          {/* INPUT */}

          <div className="chat-input">
            <button className="icon-btn">
              <FaPaperclip />
            </button>

            <input
            className="text-input"
              type="text"
              placeholder="Ask something about government schemes..."
            />

            <button className="icon-btn">
              <FaMicrophone />
            </button>

            <button className="send-btn">
              <FaPaperPlane />
            </button>
          </div>
        </div>

        {/* SIDEBAR */}

        <aside className="chat-sidebar">
          {/* <div className="sidebar-card">
            <h3>Capabilities</h3>

            <div className="feature">
              <FaBolt />

              <div>
                <h4>Smart Recommendations</h4>

                <p>AI-powered scheme matching.</p>
              </div>
            </div>

            <div className="feature">
              <FaShieldAlt />

              <div>
                <h4>Eligibility Check</h4>

                <p>Understand who can apply.</p>
              </div>
            </div>

            <div className="feature">
              <FaCheckCircle />

              <div>
                <h4>Application Guide</h4>

                <p>Documents and next steps.</p>
              </div>
            </div>

            <div className="feature">
              <FaClock />

              <div>
                <h4>Quick Responses</h4>

                <p>Receive instant answers.</p>
              </div>
            </div>
          </div> */}

          <div className="sidebar-card">
            <h3>Popular Questions</h3>

            <ul>
              <li>Which scheme is best for my business?</li>

              <li>Am I eligible for PMEGP?</li>

              <li>Required documents?</li>

              <li>How to apply online?</li>

              <li>Loan vs Grant?</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ChatbotPage;
