import { Mail, Github, Linkedin, Phone, Copy, Check } from "lucide-react";
import { useState } from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      title: "Email",
      content: "devashiva8778@gmail.com",
      href: "mailto:devashiva8778@gmail.com",
      copyable: true,
    },

    {
      icon: <Github size={20} />,
      title: "GitHub",
      content: "@Deva00912",
      href: "https://github.com/Deva00912",
    },
    {
      icon: <Linkedin size={20} />,
      title: "LinkedIn",
      content: "devendran12",
      href: "https://www.linkedin.com/in/devendran12/",
    },
  ];

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);

      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else if (type === "phone") {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const availability = [
    { label: "Status", value: "Open to Opportunities" },
    { label: "Location", value: "Chennai, India" },
    { label: "Preferred Role", value: "Frontend Developer (React)" },
  ];

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="contact-section">
            <div className="contact-header">
              <h3>Get In Touch</h3>
              <p className="contact-description">Hello! Let's Connect!</p>
            </div>

            <div className="contact-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-card-wrapper">
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : "_self"}
                    rel={
                      info.href.startsWith("http") ? "noopener noreferrer" : ""
                    }
                    className="contact-card"
                  >
                    <div className="contact-icon">{info.icon}</div>
                    <div className="contact-details">
                      <span className="contact-title">{info.title}</span>
                      <span className="contact-content">{info.content}</span>
                    </div>
                  </a>

                  {info.copyable && (
                    <button
                      className={`copy-btn-small ${info.title === "Email" && copiedEmail ? "copied" : ""} ${info.title === "Phone" && copiedPhone ? "copied" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        handleCopy(info.content, info.title.toLowerCase());
                      }}
                      aria-label={`Copy ${info.title}`}
                    >
                      {info.title === "Email" && copiedEmail ? (
                        <Check size={14} />
                      ) : info.title === "Phone" && copiedPhone ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Large Copy Buttons */}
            <div className="copy-buttons-large">
              <button
                className={`copy-btn-large ${copiedEmail ? "copied" : ""}`}
                onClick={() => handleCopy("devashiva8778@gmail.com", "email")}
              >
                {copiedEmail ? (
                  <>
                    <Check size={18} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail size={18} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="availability-section">
            <h4>Availability</h4>
            <div className="availability-list">
              {availability.map((item, index) => (
                <div key={index} className="availability-item">
                  <span className="availability-label">{item.label}:</span>
                  <span className="availability-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <div className="copyright">
              <span>© {currentYear} Devendran M</span>
              <span className="tech-stack">Built with React & Vite</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
