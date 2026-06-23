import "./About.css";

function About() {
  return (
    <section className="about" id="about" data-aos="fade-right">

      <h2 className="section-title">About Me</h2>

      <div className="about-container">

        <div className="about-left">

          <h3>Who am I?</h3>

          <p>
            Hello! I'm <span>Aradhana Kanu</span>, a Diploma Artificial Intelligence & Machine Learning student with a passion for creating beautiful,
            responsive, and user-friendly websites.
          </p>

          <p>
            I have completed my first and second year diploma with good
            academic performance and enjoy learning modern web
            technologies.
          </p>

          <p>
            I have completed an MS Office course and learned HTML, CSS,
            JavaScript, and I am currently learning React at Elite Forums
            as an ITR.
          </p>

          <p>
            My goal is to become a skilled Frontend Developer and
            participate in hackathons and real-world projects.
          </p>

        </div>

        <div className="about-right">

          <div className="info-card">
            <h3>Education</h3>
            <p>Diploma in Artificial Intelligence & Machine Learning</p>
          </div>

          <div className="info-card">
            <h3>Experience</h3>
            <p>ITR at Elite Forums</p>
          </div>

          <div className="info-card">
            <h3>Skills</h3>
            <p>HTML • CSS • JavaScript • React</p>
          </div>

          <div className="info-card">
            <h3>Goal</h3>
            <p>Become a Frontend Developer,

               Learn React

               Participate in Hackathons

               Become a Full Stack Developer</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;