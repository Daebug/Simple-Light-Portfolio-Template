function Projects() {
    const projects = [
      {
        title: "E-commerce Website",
        description: "A responsive e-commerce website built with React and CSS",
        tags: ["React", "CSS", "JavaScript"],
        image: "project1.jpg"
      },
      {
        title: "Weather App",
        description: "Real-time weather application using public API",
        tags: ["React", "API", "CSS"],
        image: "project2.jpg"
      },
      {
        title: "Task Manager",
        description: "A simple task management application with local storage",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "project3.jpg"
      }
    ]
  
    return (
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-image">
                  <div className="image-placeholder"></div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span className="tag" key={tagIndex}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="#" className="btn btn-small">View Project</a>
                    <a href="#" className="btn btn-small btn-outline">Source Code</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  
  export default Projects