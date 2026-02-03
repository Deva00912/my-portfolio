import { Github, Linkedin, Mail, Phone, ExternalLink } from "lucide-react";
import profilePicture from "../../assets/devendran-picture.JPG";
import "./About.css";

function About() {
  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: "https://github.com/Deva00912",
      label: "GitHub",
      text: "@Deva00912",
    },
    {
      icon: <Linkedin size={20} />,
      href: "https://www.linkedin.com/in/devendran12/",
      label: "LinkedIn",
      text: "devendran12",
    },
    {
      icon: <Mail size={20} />,
      href: "mailto:devashiva8778@gmail.com",
      label: "Email",
      text: "devashiva8778@gmail.com",
    },
    {
      icon: <Phone size={20} />,
      href: "tel:+919025013771",
      label: "Phone",
      text: "+91 9025013771",
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <p>
                Hello! I'm <span className="highlight">Devendran M</span>, a
                passionate Frontend Developer with 1+ years of experience
                building production-grade web applications using React and
                modern JavaScript ecosystems. Currently pursuing my M.E. in
                Computer Science at Anna University while actively working on
                innovative projects.
              </p>
              <p>
                At <span className="highlight">Byepo Technologies</span>, I
                developed a comprehensive clinic management platform using{" "}
                <span className="highlight">
                  React, Redux-Saga, and Node.js
                </span>
                , implementing features like appointment scheduling, user
                authentication, and responsive UI design with{" "}
                <span className="highlight">Cypress.js</span> testing.
              </p>
              <p>
                My expertise lies in creating scalable frontend architectures,
                implementing robust state management with Redux-Saga, and
                ensuring code quality through comprehensive testing. I'm
                passionate about building accessible, performant applications
                that solve real-world problems.
              </p>
              <p>
                Currently, I'm engaged in research on{" "}
                <span className="highlight">3D Scene Visualization</span> using
                Gaussian Splatting techniques, exploring how advanced
                visualization can be integrated into web applications through
                WebGL and Three.js.
              </p>
            </div>

            <div className="skills-highlight">
              <h3 className="skills-title">Technical Expertise</h3>
              <div className="skills-tags">
                <span className="skill-tag highlight">React</span>
                <span className="skill-tag highlight">Redux-Saga</span>
                <span className="skill-tag highlight">TypeScript</span>
                <span className="skill-tag highlight">Node.js</span>
                <span className="skill-tag highlight">Cypress.js</span>
                <span className="skill-tag highlight">REST APIs</span>
                {/* <span className="skill-tag highlight">MongoDB</span> */}
                <span className="skill-tag highlight">Firebase</span>
              </div>
            </div>

            <div className="social-links-section">
              <h3 className="social-title">Connect with me</h3>
              <div className="social-links-grid">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label !== "Phone" ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="social-link-card"
                    aria-label={link.label}
                  >
                    <div className="social-link-content">
                      <div className="social-icon-wrapper">{link.icon}</div>
                      <div className="social-link-info">
                        <span className="social-label">{link.label}</span>
                        <span className="social-text">{link.text}</span>
                      </div>
                      {link.label !== "Phone" && (
                        <ExternalLink size={16} className="external-icon" />
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="about-sidebar">
            <div className="profile-section">
              <div className="profile-image-wrapper">
                <div className="profile-image-container">
                  <img
                    src={profilePicture}
                    alt="Devendran - Frontend Engineer"
                    className="profile-image"
                  />
                  <div className="profile-decoration">
                    <div className="decoration-box"></div>
                    <div className="decoration-box"></div>
                  </div>
                </div>
              </div>

              <div className="profile-info">
                <h3 className="profile-name">Devendran M</h3>
                <p className="profile-title">Frontend Developer (React)</p>
                <div className="profile-location">
                  <span>Chennai, India</span>
                </div>
                <div className="education-info">
                  <p className="education-item">
                    <strong>M.E. Computer Science</strong>
                    <br />
                    Anna University (2024-2026)
                  </p>
                  <p className="education-item">
                    <strong>B.E. ECE</strong>
                    <br />
                    TPGIT, Vellore (2019-2023)
                  </p>
                </div>
                <div className="profile-tags">
                  <span className="tag">React Specialist</span>
                  <span className="tag">Full-Stack Capable</span>
                  <span className="tag">Research Oriented</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
