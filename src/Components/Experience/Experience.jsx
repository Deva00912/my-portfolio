import { Briefcase, Calendar, MapPin } from "lucide-react";
import "./Experience.css";

function Experience() {
  const experiences = [
    {
      id: 1,
      title: "Frontend Developer (React)",
      company: "Byepo Technologies",
      period: "June 2023 - June 2024",
      location: "Chennai, India",
      description:
        "Developed a production clinic management platform serving healthcare providers with full-stack capabilities.",
      responsibilities: [
        "Built clinic management platform using React, Redux-Saga, and Node.js with real-time appointment scheduling",
        "Implemented secure user authentication and patient profile management systems",
        "Created reusable React component library with comprehensive Cypress.js test coverage (85%+)",
        "Designed and integrated REST APIs for efficient data synchronization workflows",
        "Optimized application performance through code splitting and lazy loading",
        "Collaborated in agile development processes with regular code reviews",
      ],
      technologies: [
        "React",
        "Redux-Saga",
        "Node.js",
        "Firebase",
        "Cypress.js",
        "REST APIs",
        "Express.js",
        "Git",
      ],
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Professional Experience & Education</h2>

        <div className="experience-timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-card">
              <div className="experience-header">
                <div className="experience-title">
                  <h3>{exp.title}</h3>
                  <span className="company">{exp.company}</span>
                </div>

                <div className="experience-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p className="experience-description">{exp.description}</p>

              <div className="responsibilities-section">
                <h4 className="responsibilities-title">
                  Key Responsibilities:
                </h4>
                <ul className="responsibilities">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="responsibility-item">
                      <span className="bullet">▹</span>
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="technologies-section">
                <h4
                  className="technologies-title"
                  style={{ paddingBottom: "8px" }}
                >
                  Technologies Used:
                </h4>
                <div className="technologies">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education Section in Experience Timeline */}
          <div className="experience-card education-card">
            <div className="experience-header">
              <div className="experience-title">
                <h3>M.E. Computer Science and Engineering</h3>
                <span className="company">
                  Anna University - College of Engineering, Guindy
                </span>
              </div>

              <div className="experience-meta">
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>2024 - 2026 (Expected)</span>
                </div>
                <div className="meta-item">
                  <span>CGPA: 7.66</span>
                </div>
              </div>
            </div>

            <div className="education-details">
              <div className="education-project">
                <h4>Research Project: 3D Scene Visualization</h4>
                <ul className="responsibilities">
                  <li className="responsibility-item">
                    <span className="bullet">▹</span>
                    Implementing Gaussian Splatting techniques for advanced 3D
                    visualization
                  </li>
                  <li className="responsibility-item">
                    <span className="bullet">▹</span>
                    Building foundational knowledge for WebGL/Three.js web
                    applications
                  </li>
                  <li className="responsibility-item">
                    <span className="bullet">▹</span>
                    Focus on optimization of 3D rendering algorithms and
                    implementation
                  </li>
                </ul>
                <div className="technologies">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">Gaussian Splatting</span>
                  <span className="tech-tag">Open3D</span>
                  <span className="tech-tag">3D Visualization</span>
                </div>
              </div>
            </div>
          </div>

          {/* Previous Education */}
          <div className="experience-card education-card">
            <div className="experience-header">
              <div className="experience-title">
                <h3>B.E. Electronics & Communication Engineering</h3>
                <span className="company">
                  Thanthai Periyar Govt Institute of Technology, Vellore
                </span>
              </div>

              <div className="experience-meta">
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>2019 - 2023</span>
                </div>
                <div className="meta-item">
                  <span>CGPA: 8.01</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
