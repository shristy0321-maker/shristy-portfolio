import './Skills.css'

const skillCategories = [
  {
    title: 'Product Management',
    skills: [
      { name: 'Product Strategy', level: 95 },
      { name: 'Roadmapping', level: 92 },
      { name: 'User Stories & Backlog', level: 95 },
      { name: 'A/B Testing', level: 88 },
      { name: 'Go-to-Market', level: 85 },
    ],
  },
  {
    title: 'Research & Analytics',
    skills: [
      { name: 'User Interviews', level: 93 },
      { name: 'Data Analysis', level: 90 },
      { name: 'Competitive Analysis', level: 92 },
      { name: 'Usability Testing', level: 88 },
      { name: 'Survey Design', level: 85 },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Jira / Linear', level: 95 },
      { name: 'Figma / Sketch', level: 82 },
      { name: 'Amplitude / Mixpanel', level: 88 },
      { name: 'SQL', level: 80 },
      { name: 'Google Analytics', level: 90 },
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Skills</span>
          <h2 className="section-title">My Toolkit</h2>
          <p className="section-description">
            The methodologies, frameworks, and tools I leverage to ship successful products.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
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

        <div className="certifications">
          <h3 className="cert-title">Certifications & Training</h3>
          <div className="cert-grid">
            <div className="cert-item">
              <div className="cert-badge">PSM I</div>
              <span>Professional Scrum Master</span>
            </div>
            <div className="cert-item">
              <div className="cert-badge">CSPO</div>
              <span>Certified Scrum Product Owner</span>
            </div>
            <div className="cert-item">
              <div className="cert-badge">GAIQ</div>
              <span>Google Analytics Individual Qualification</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
