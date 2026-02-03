import { Github, ExternalLink, Calendar, Briefcase } from "lucide-react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Clinic Management Platform",
      description:
        "Web application for clinic management system for healthcare providers with appointment scheduling, patient records, and admin dashboard.",
      longDescription:
        "Production-grade healthcare management solution built with React frontend and Node.js backend. Features include real-time appointment booking, secure patient data management, and comprehensive admin controls.",
      image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800",
      technologies: [
        "React",
        "Redux-Saga",
        "Firebase",
        "Cypress.js",
        "Storybook",
      ],
      features: [
        "Appointment Scheduling",
        "User Authentication",
        "Patient Records",
        "Admin Dashboard",
        "Responsive Design",
      ],
      company: "Byepo Technologies",
      period: "June 2023 - June 2024",
      type: "Professional",
      stats: { coverage: "85%+", users: "Healthcare Providers" },
    },
    {
      id: 2,
      title: "3D Scene Visualization Research",
      description:
        "Academic research project implementing Gaussian Splatting techniques for advanced 3D visualization and rendering.",
      longDescription:
        "Research focused on Gaussian Splatting methods for efficient 3D scene representation and visualization. Building foundational knowledge for future WebGL/Three.js web applications.",
      image:
        "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800",
      technologies: [
        "Python",
        "Pytorch",
        "Gaussian Splatting",
        "Open3D",
        "3D Visualization",
        "Research",
      ],
      features: [
        "3D Rendering",
        "Algorithm Optimization",
        "Visualization Research",
        "Academic Project",
      ],
      company: "Anna University",
      period: "2024 - Present",
      type: "Research",
      stats: { institution: "Anna University", status: "Ongoing" },
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects & Research</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-overlay">
                  <div className="project-meta">
                    <div className="meta-item">
                      <Calendar size={14} />
                      <span>{project.period}</span>
                    </div>
                    <div className="meta-item">
                      <Briefcase size={14} />
                      <span>{project.company}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <div className="project-title-section">
                    <h3>{project.title}</h3>
                    <div className="project-badges">
                      <span className="project-type">{project.type}</span>
                      <span className="project-company">{project.company}</span>
                    </div>
                  </div>
                  <div className="project-links">
                    {project?.links && project?.links?.github && (
                      <a
                        href={project?.links?.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="GitHub Repository"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project?.links?.live && (
                      <a
                        href={project?.links?.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Features</h4>
                  <div className="features-list">
                    {project.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag" title={feature}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-technologies">
                  <h4>Technologies</h4>
                  <div className="technologies-list">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="technology-tag" title={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
