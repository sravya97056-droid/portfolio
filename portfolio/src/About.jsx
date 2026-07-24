function About() {
  return (
    <section id="about" className="about section">
      <h2>About Me</h2>

      <p>
        Hi, I'm <strong>Sravya</strong>, a passionate Frontend Developer who
        enjoys creating modern, responsive, and user-friendly web applications.
        I love learning new technologies and building projects using React.
      </p>

      <div className="about-cards">
        <div className="card">
          <h3>Education</h3>
          <p>B.Tech - Computer Science</p>
        </div>

        <div className="card">
          <h3>Experience</h3>
          <p>Frontend Projects & Internships</p>
        </div>

        <div className="card">
          <h3>Location</h3>
          <p>India</p>
        </div>
      </div>
    </section>
  );
}

export default About;