function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Responsive React portfolio.",
      github: "#",
      live: "#",
    },
    {
      title: "Weather App",
      description: "Weather Forecast using API.",
      github: "#",
      live: "#",
    },
    {
      title: "To Do App",
      description: "Task Management using React.",
      github: "#",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="projects section">
      <h2>Projects</h2>

      <div className="project-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.title}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="buttons">
              <a href={project.github}>GitHub</a>
              <a href={project.live}>Live Demo</a>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;