import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section className="projects" id="projects"  data-aos="fade-up">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600"
            alt="Fashion Website"
          />

          <div className="project-content">
            <h3>Fashion E-Commerce Website</h3>

            <p>
              A responsive fashion shopping website built using HTML, CSS,
              JavaScript and React.
            </p>

            <div className="tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>

            <div className="project-buttons">
              <a href="#">
                <FaGithub /> GitHub
              </a>

              <a href="#">
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
            alt="Portfolio"
          />

          <div className="project-content">
            <h3>Personal Portfolio</h3>

            <p>
              A modern portfolio website developed using React to showcase my
              education, skills and projects.
            </p>

            <div className="tech">
              <span>React</span>
              <span>CSS</span>
            </div>

            <div className="project-buttons">
              <a href="#">
                <FaGithub /> GitHub
              </a>

              <a href="#">
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;