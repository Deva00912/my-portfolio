import {
  Code,
  Palette,
  Database,
  Server,
  Smartphone,
  TestTube,
  Globe,
} from "lucide-react";
import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      icon: <Code size={24} />,
      title: "Frontend Development",
      skills: [
        { name: "React", level: 90 },
        { name: "Redux-Saga", level: 85 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "HTML5/CSS3", level: 92 },
        { name: "Responsive Design", level: 90 },
        { name: "TypeScript", level: 75 },
      ],
    },
    {
      icon: <TestTube size={24} />,
      title: "Testing & Quality",
      skills: [
        { name: "Cypress.js", level: 85 },
        { name: "Component Testing", level: 80 },
        { name: "Integration Testing", level: 82 },
        { name: "Test Coverage", level: 85 },
        { name: "Debugging", level: 88 },
        { name: "Code Review", level: 85 },
      ],
    },
    {
      icon: <Server size={24} />,
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 78 },
        { name: "REST APIs", level: 85 },
        { name: "JWT Authentication", level: 82 },
        { name: "API Integration", level: 85 },
        { name: "Middleware", level: 80 },
      ],
    },
    {
      icon: <Database size={24} />,
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 75 },
        { name: "Firebase", level: 70 },
        { name: "Database Design", level: 72 },
        { name: "Data Modeling", level: 70 },
        { name: "CRUD Operations", level: 85 },
        { name: "NoSQL", level: 75 },
      ],
    },
    {
      icon: <Smartphone size={24} />,
      title: "Tools & DevOps",
      skills: [
        { name: "Git/GitHub", level: 85 },
        { name: "npm/yarn", level: 88 },
        { name: "Webpack", level: 75 },
        { name: "Postman", level: 80 },
        { name: "Agile/Scrum", level: 82 },
        { name: "CI/CD Basics", level: 70 },
      ],
    },
    {
      icon: <Palette size={24} />,
      title: "Research & Specialization",
      skills: [
        { name: "3D Visualization", level: 65 },
        { name: "Gaussian Splatting", level: 60 },
        { name: "Research Methodology", level: 75 },
        { name: "Academic Writing", level: 80 },
        { name: "WebGL Concepts", level: 60 },
        { name: "Python for Research", level: 70 },
      ],
    },
  ];

  // Languages section
  const languages = [
    { name: "English", level: "Fluent", proficiency: 85 },
    { name: "Hindi", level: "Fluent", proficiency: 85 },
    { name: "Tamil", level: "Fluent", proficiency: 85 },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>

        <div className="skills-intro">
          <p>
            With 1+ years of professional experience and ongoing academic
            research, I've developed expertise across the full stack with a
            focus on frontend development and testing.
          </p>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages Section - Fixed Design */}
        <div className="languages-section">
          <div className="languages-header">
            <Globe size={24} className="languages-icon" />
            <h3 className="languages-title">Languages</h3>
          </div>
          <div className="languages-grid">
            {languages.map((language, index) => (
              <div key={index} className="language-card">
                <div className="language-info">
                  <span className="language-name">{language.name}</span>
                  <div className="language-level-info">
                    <span className="language-level">{language.level}</span>
                    <div className="language-proficiency-bar">
                      <div
                        className="proficiency-fill"
                        style={{ width: `${language.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="language-proficiency">
                  <span className="proficiency-percentage">
                    {language.proficiency}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
