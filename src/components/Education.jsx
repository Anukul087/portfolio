import { motion } from "framer-motion";
import educationSvg from "../assets/education.svg";
import collegeLogo from "../assets/college.png";
import schoolLogo from "../assets/school.png";

function Education() {
  return (
    <section id="education" className="education">

      {/* LEFT SIDE SVG */}
      <motion.div
        className="education-left"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <img src={educationSvg} alt="Education illustration" />
      </motion.div>

      {/* RIGHT SIDE CONTENT */}
      <motion.div
        className="education-right"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >

        <h2 className="edu-title">Education</h2>

        {/* COLLEGE */}
        <motion.div
          className="edu-item"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <img src={collegeLogo} className="edu-logo" alt="College logo" />
          <div className="edu-content">
            <h3>Chandigarh University</h3>
            <p className="edu-degree">
              Bachelor's of Technology in Computer Science Engineering
            </p>
            <p className="edu-date">
              July 2023 – May 2027
            </p>
            <p>CGPA: 7.17 (till now)</p>
            <ul>
              <li>Participated in coding activities and workshops</li>
            </ul>
          </div>
        </motion.div>

        <hr />

        {/* SENIOR SECONDARY */}
        <motion.div
          className="edu-item"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <img src={schoolLogo} className="edu-logo" alt="School logo" />
          <div className="edu-content">
            <h3>Saint Xavier's School Bhiwadi</h3>
            <p className="edu-degree">Senior Secondary School</p>
            <p className="edu-date">April 2020 – May 2022</p>
            <p>Scored 75%</p>
            <ul>
              <li>Participated in Academics and Technical Activities</li>
            </ul>
          </div>
        </motion.div>

        <hr />

        {/* HIGH SCHOOL */}
        <motion.div
          className="edu-item"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <img src={schoolLogo} className="edu-logo" alt="School logo" />
          <div className="edu-content">
            <h3>Saint Xavier's School Bhiwadi</h3>
            <p className="edu-degree">High School</p>
            <p className="edu-date">April 2019 – May 2020</p>
            <p>Scored 78%</p>
            <ul>
              <li>Participated in Sports and Cultural Events</li>
            </ul>
          </div>
        </motion.div>

      </motion.div>

    </section>
  );
}

export default Education;