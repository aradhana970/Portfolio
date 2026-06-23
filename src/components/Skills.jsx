import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaMicrosoft,
  FaGithub,
} from "react-icons/fa";

function Skills() {
  return (
    <section
  className="skills"
  id="skills"
  data-aos="zoom-in"
>
      <h2 className="section-title">My Skills</h2>

      <div className="skills-container">

        <div className="skill-card">
          <FaHtml5 className="skill-icon html" />
          <h3>HTML</h3>
          <div className="progress">
            <div className="progress-bar html-bar"></div>
          </div>
          <span>90%</span>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon css" />
          <h3>CSS</h3>
          <div className="progress">
            <div className="progress-bar css-bar"></div>
          </div>
          <span>80%</span>
        </div>

        <div className="skill-card">
          <FaJs className="skill-icon js" />
          <h3>JavaScript</h3>
          <div className="progress">
            <div className="progress-bar js-bar"></div>
          </div>
          <span>40%</span>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon react" />
          <h3>React</h3>
          <div className="progress">
            <div className="progress-bar react-bar"></div>
          </div>
          <span>20%</span>
        </div>

        <div className="skill-card">
          <FaMicrosoft className="skill-icon office" />
          <h3>MS Office</h3>
          <div className="progress">
            <div className="progress-bar office-bar"></div>
          </div>
          <span>80%</span>
        </div>

        <div className="skill-card">
          <FaGithub className="skill-icon github" />
          <h3>Git & GitHub</h3>
          <div className="progress">
            <div className="progress-bar github-bar"></div>
          </div>
          <span>60%</span>
        </div>

      </div>
    </section>
  );
}

export default Skills;