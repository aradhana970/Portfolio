import "./Education.css";
import { FaGraduationCap, FaLaptopCode, FaRocket } from "react-icons/fa";

function Education() {
  return (
    <section
  className="education"
  id="education"
  data-aos="fade-left"
>
      <h2 className="section-title">Education</h2>

      <div className="timeline">

        <div className="timeline-item">
          <div className="icon">
            <FaGraduationCap />
          </div>

          <div className="content">
            <h3>First Year Diploma</h3>
            <p>
              Completed First Year Diploma in Computer Engineering with good
              academic performance.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="icon">
            <FaGraduationCap />
          </div>

          <div className="content">
            <h3>Second Year Diploma</h3>
            <p>
              Completed Second Year Diploma in Computer Engineering with good
              academic performance.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="icon">
            <FaLaptopCode />
          </div>

          <div className="content">
            <h3>Elite Forums (Current)</h3>
            <p>
              Currently learning React and Frontend Development as an ITR,
              building modern and responsive web applications.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="icon">
            <FaRocket />
          </div>

          <div className="content">
            <h3>Future Goal</h3>
            <p>
              Become a Frontend Developer, participate in hackathons, and grow
              into a Full Stack Developer.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;