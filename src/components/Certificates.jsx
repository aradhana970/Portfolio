import "./Certificates.css";
import {
  FaCertificate,
  FaLaptopCode,
  FaReact,
  FaUsers,
  FaTrophy,
} from "react-icons/fa";

function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <h2 className="section-title">Certificates & Achievements</h2>

      <div className="certificate-container">

        <div className="certificate-card">
          <FaCertificate className="certificate-icon" />
          <h3>MS Office Course</h3>
          <p>
            Successfully completed an MS Office course covering Word,
            Excel, PowerPoint, and other productivity tools.
          </p>
        </div>

        <div className="certificate-card">
          <FaLaptopCode className="certificate-icon" />
          <h3>Frontend Development</h3>
          <p>
            Learned HTML, CSS, and JavaScript and developed responsive
            websites.
          </p>
        </div>

        <div className="certificate-card">
          <FaReact className="certificate-icon" />
          <h3>React Training</h3>
          <p>
            Currently learning React and modern frontend development at
            Elite Forums as an ITR.
          </p>
        </div>

        <div className="certificate-card">
          <FaUsers className="certificate-icon" />
          <h3>Technical Events</h3>
          <p>
            Participated in technical events to improve knowledge,
            teamwork, and communication skills.
          </p>
        </div>

        <div className="certificate-card">
          <FaTrophy className="certificate-icon" />
          <h3>Future Goals</h3>
          <p>
            Planning to participate in hackathons and build real-world
            React projects.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Certificates;