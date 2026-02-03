import { useState, useEffect } from "react";
import {
  Menu,
  X,
  FileText,
  Download,
  Loader2,
  Check,
  AlertCircle,
} from "lucide-react";

import "./Header.css";
import {
  checkResumeAvailability,
  downloadResume,
} from "../../Utils/resumeDownload";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState({
    success: null,
    message: "",
    filename: "",
  });
  const [resumeAvailable, setResumeAvailable] = useState(true);

  const navItems = [
    { number: "01.", label: "About", href: "#about" },
    { number: "02.", label: "Experience", href: "#experience" },
    { number: "03.", label: "Projects", href: "#projects" },
    { number: "04.", label: "Skills", href: "#skills" },
    { number: "05.", label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // Check if resume is available
    checkResumeAvailability().then((available) => {
      setResumeAvailable(available);
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleResumeDownload = async () => {
    if (isDownloading) return;

    setIsDownloading(true);
    setDownloadStatus({
      success: null,
      message: "Downloading...",
      filename: "",
    });

    try {
      const result = await downloadResume();

      if (result.success) {
        setDownloadStatus({
          success: true,
          message: "Downloaded successfully!",
          filename: result.filename,
        });

        // Reset status after 3 seconds
        setTimeout(() => {
          setDownloadStatus({ success: null, message: "", filename: "" });
        }, 3000);
      } else {
        setDownloadStatus({
          success: false,
          message: "Download failed. Please try again.",
          filename: "",
        });
      }
    } catch (error) {
      console.error("Download error:", error);
      setDownloadStatus({
        success: false,
        message: "An error occurred. Please try again.",
        filename: "",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  // For smooth scrolling (if you have this utility)
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    // Simple scroll to section
    const element = document.querySelector(href);
    if (element) {
      const headerHeight =
        document.querySelector(".header")?.offsetHeight || 100;
      const elementPosition = element.offsetTop - headerHeight - 20;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <a
              href="/"
              aria-label="Home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="logo-link"
            >
              {/* <div className="logo-simple">D</div> */}
              <span className="logo-name">Devendran</span>
            </a>
          </div>

          {/* Navigation */}
          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.label} className="nav-item">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="nav-link"
                  >
                    <span className="nav-number">{item.number}</span>
                    <span className="nav-label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Resume Button with Status */}
            <div className="resume-btn-container">
              <button
                onClick={handleResumeDownload}
                className={`resume-btn ${isDownloading ? "downloading" : ""} ${downloadStatus.success ? "success" : downloadStatus.success === false ? "error" : ""}`}
                disabled={isDownloading || !resumeAvailable}
                aria-label={
                  resumeAvailable ? "Download Resume" : "Resume Unavailable"
                }
                title={!resumeAvailable ? "Resume file not found" : ""}
              >
                <div className="btn-content">
                  {/* Icon based on state */}
                  {isDownloading ? (
                    <Loader2 size={16} className="btn-icon spin" />
                  ) : downloadStatus.success === true ? (
                    <Check size={16} className="btn-icon" />
                  ) : downloadStatus.success === false ? (
                    <AlertCircle size={16} className="btn-icon" />
                  ) : !resumeAvailable ? (
                    <AlertCircle size={16} className="btn-icon" />
                  ) : (
                    <FileText size={16} className="btn-icon" />
                  )}

                  {/* Text based on state */}
                  <span className="btn-text">
                    {isDownloading
                      ? "Downloading..."
                      : downloadStatus.success === true
                        ? "Downloaded!"
                        : downloadStatus.success === false
                          ? "Error"
                          : !resumeAvailable
                            ? "Resume"
                            : "Resume"}
                  </span>

                  {/* Download icon (only when idle) */}
                  {!isDownloading &&
                    downloadStatus.success === null &&
                    resumeAvailable && (
                      <Download size={14} className="download-icon" />
                    )}
                </div>
              </button>

              {/* Status message tooltip */}
              {(downloadStatus.message || !resumeAvailable) && (
                <div
                  className={`status-message ${!resumeAvailable ? "warning" : ""}`}
                >
                  {!resumeAvailable
                    ? "Resume file not found. Please check assets/documents/ folder."
                    : downloadStatus.message}

                  {downloadStatus.filename && (
                    <span className="filename">
                      Saved as: {downloadStatus.filename}
                    </span>
                  )}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
