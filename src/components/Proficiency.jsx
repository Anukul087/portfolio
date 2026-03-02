import { motion } from "framer-motion";
import profSvg from "../assets/proficiency.svg";

const skills = [
  { title: "Frontend Engineering", level: 90 },
  { title: "Backend Development", level: 80 },
  { title: "Programming Fundamentals", level: 75 },
  { title: "Version Control & Collaboration", level: 85 },
  { title: "UI / UX Understanding", level: 70 },
];

function Proficiency() {
  return (
    <section id="proficiency" className="proficiency">

      {/* LEFT SIDE */}
      <motion.div
        className="proficiency-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.3 }}
      >

        <h2 className="prof-title">Technical Strength</h2>

        {skills.map((skill, index) => (
          <div className="skill" key={index}>
            <div className="skill-header">
              <span>{skill.title}</span>
            </div>

            <div className="bar">
              <motion.div
                className="progress"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{
                  duration: 1,
                  delay: 0.2 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        ))}

      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="proficiency-right"
        initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{
          duration: 1,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1]
        }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <img src={profSvg} alt="Proficiency Illustration" />
      </motion.div>

    </section>
  );
}

export default Proficiency;