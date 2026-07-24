import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";

function Skills() {
  return (
    <section id="skills" className="skills section">

      <h2>Skills</h2>

      <div className="skills-grid">

        <div className="skill">
          <FaHtml5 />
          <h3>HTML</h3>
        </div>

        <div className="skill">
          <FaCss3Alt />
          <h3>CSS</h3>
        </div>

        <div className="skill">
          <IoLogoJavascript />
          <h3>JavaScript</h3>
        </div>

        <div className="skill">
          <FaReact />
          <h3>React</h3>
        </div>

        <div className="skill">
          <FaGitAlt />
          <h3>Git</h3>
        </div>

        <div className="skill">
          <FaGithub />
          <h3>GitHub</h3>
        </div>

      </div>

    </section>
  );
}

export default Skills;