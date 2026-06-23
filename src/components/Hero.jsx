import "./Hero.css";
import profile from "../assets/images/profile.jpeg";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <section className="hero" data-aos="fade-up">

      <div className="hero-text">

        <p className="hello">Hello, I'm 👋</p>

        <h1>Aradhana Kanu</h1>

        <h2 className="typing">
  <Typewriter
    words={[
      "Frontend Developer",
      "React Learner",
      "Web Developer",
      "AIML Student",
    ]}
    loop={0}
    cursor
    cursorStyle="|"
    typeSpeed={80}
    deleteSpeed={50}
    delaySpeed={1500}
  />
</h2>

        <p className="description">
          I am a Diploma Artificial Intelligence & Machine Learning student passionate about
          creating responsive and modern websites using HTML, CSS,
          JavaScript and React.
        </p>

        <div className="buttons">

          <a href="/resume.pdf" download>
  <button className="resume-btn">
    📄 Download Resume
  </button>
</a>

          <button className="contact-btn">
            📩 Contact Me
          </button>

        <div className="social-icons">
        <a href="https://github.com/" target="_blank">
           <FaGithub />
        </a>

        <a href="https://linkedin.com/" target="_blank">
           <FaLinkedin />
        </a>

        <a href="mailto:your@email.com">
            <FaEnvelope />
        </a>
        </div>  

        </div>

      </div>

      <div className="hero-image">

        <img
          src={profile}
          alt="Aradhana Kanu"
        />

      </div>

    </section>
  );
}

export default Hero;