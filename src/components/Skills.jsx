function Skills() {
    const skillCategories = [
      {
        category: "Frontend",
        skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"]
      },
      {
        category: "Tools",
        skills: ["Git", "VS Code", "Figma", "npm", "Vite"]
      },
      {
        category: "Soft Skills",
        skills: ["Problem Solving", "Team Collaboration", "Communication", "Time Management"]
      }
    ]
  
    return (
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">My Skills</h2>
          <div className="skills-container">
            {skillCategories.map((category, index) => (
              <div className="skill-category" key={index}>
                <h3>{category.category}</h3>
                <div className="skill-list">
                  {category.skills.map((skill, skillIndex) => (
                    <div className="skill-item" key={skillIndex}>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  
  export default Skills