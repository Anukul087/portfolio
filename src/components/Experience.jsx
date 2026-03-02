import { motion } from "framer-motion";
import expLogo from "../assets/experience.png";

function Experience() {
  return (
    <section id="experience" className="experience">

      <motion.h2
        className="experience-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
      >
        Experience
      </motion.h2>

      {/* INTERNSHIP EXPERIENCE */}
      <motion.div
        className="exp-card"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >

        <div className="exp-header">
          <h3>Hero MotoCorp Ltd</h3>
        </div>

        <div className="exp-logo-wrapper">
          <img src={expLogo} alt="Hero MotoCorp" className="exp-logo" />
        </div>

        <div className="exp-content">

          <h3 className="exp-role">
            IT Infrastructure & Monitoring Intern
          </h3>

          <p className="exp-date">
            May 2025 – July 2025
          </p>

          <ul className="exp-list">
            <li>
              Installed and configured monitoring tools including Zabbix, Nagios, and PRTG for enterprise infrastructure monitoring.
            </li>
            <li>
              Monitored servers, network devices, and system performance to ensure uptime and reliability.
            </li>
            <li>
              Assisted in troubleshooting hardware, network, and system-related issues.
            </li>
            <li>
              Worked with IT infrastructure team to maintain system performance and asset tracking.
            </li>
            <li>
              Developed full stack web applications using React.js, Node.js, and MySQL.
            </li>
          </ul>

        </div>

      </motion.div>

    </section>
  );
}

export default Experience;