import { motion } from "framer-motion";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

function Projects() {

  const projects = [
    {
      title: "Library Management System",
      desc: "Full stack web application to manage books, users and issue records with proper database integration.",
      image: project1,
      link: "#"
    },
    {
      title: "Fake News Detection",
      desc: "Machine learning model that classifies news articles using NLP techniques and classification algorithms.",
      image: project2,
      link: "#"
    },
    {
      title: "Movie Recommendation System",
      desc: "Recommendation engine using collaborative filtering to suggest movies based on user preferences.",
      image: project3,
      link: "#"
    }
  ];

  return (
    <section id="projects" className="projects">

      {/* HEADER */}
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
      >
        <h2 className="projects-title">Projects</h2>
        <p className="projects-subtitle">
          Selected personal and academic work
        </p>
      </motion.div>

      {/* CARDS */}
      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2 + index * 0.15,
              ease: [0.22, 1, 0.36, 1]
            }}
            viewport={{ once: true }}
          >
            <div className="project-img-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-img"
              />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <a href={project.link} className="project-btn">
                View Project →
              </a>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default Projects;