import { motion } from "framer-motion";
import devSvg from "../assets/whatido.svg";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaGitAlt
} from "react-icons/fa";

import {
  SiMysql,
  SiC,
  SiCplusplus
} from "react-icons/si";

function WhatIDo() {
  return (
    <section id="whatido" className="whatido">

      {/* LEFT SIDE */}
      <motion.div
        className="whatido-left"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <img src={devSvg} alt="Developer working" />
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="whatido-right"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >

        <h2 className="whatido-title">What I Do</h2>

        <p className="whatido-subtitle">
          CRAZY SOFTWARE DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK
        </p>

        {/* TECH GRID */}
        <div className="tech-grid">
          <div className="tech-item"><FaHtml5 /><span>HTML5</span></div>
          <div className="tech-item"><FaCss3Alt /><span>CSS3</span></div>
          <div className="tech-item"><FaJs /><span>JavaScript</span></div>
          <div className="tech-item"><FaReact /><span>React</span></div>
          <div className="tech-item"><FaNodeJs /><span>Node.js</span></div>
          <div className="tech-item"><SiMysql /><span>MySQL</span></div>
          <div className="tech-item"><FaPython /><span>Python</span></div>
          <div className="tech-item"><SiC /><span>C</span></div>
          <div className="tech-item"><SiCplusplus /><span>C++</span></div>
          <div className="tech-item"><FaGitAlt /><span>Git</span></div>
          <div className="tech-item"><FaGithub /><span>GitHub</span></div>
        </div>

        {/* LIST */}
        <ul className="whatido-list">
          <li>⚡ Develop highly interactive Frontend / User Interfaces</li>
          <li>⚡ Develop backend services and REST APIs using Node.js</li>
          <li>⚡ Build full stack applications using MERN stack</li>
        </ul>

      </motion.div>

    </section>
  );
}

export default WhatIDo;