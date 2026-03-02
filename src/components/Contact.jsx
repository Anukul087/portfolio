import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import contactSvg from "../assets/contact.svg";

function Contact() {
  return (
    <section id="contact" className="contact">

      {/* LEFT SIDE */}
      <div className="contact-left">

        <motion.h2
          className="contact-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get In Touch <span className="emoji">☎️</span>
        </motion.h2>

        <p className="contact-subtitle">
          Discuss a project or just want to say hi? My inbox is open.
        </p>

        <div className="icons">
          <a
            href="https://github.com/Anukul087/"
            target="_blank"
            rel="noreferrer"
            className="icon github"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/anukul-singh-8a4823288/"
            target="_blank"
            rel="noreferrer"
            className="icon linkedin"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:proanukul087@gmail.com"
            className="icon email"
          >
            <FaEnvelope />
          </a>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <motion.img
          src={contactSvg}
          alt="Contact illustration"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        />
      </div>

    </section>
  );
}

export default Contact;