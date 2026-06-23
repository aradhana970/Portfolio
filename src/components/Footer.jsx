import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>Aradhana Kanu</h2>

      <p>Frontend Developer | React Learner</p>

      <div className="footer-icons">
        <a href="#"><FaGithub /></a>
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaInstagram /></a>
      </div>

      <p>© 2026 Aradhana Kanu. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;