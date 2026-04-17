import { useState, useEffect } from 'react';
import './main.css';
import { myProjects } from './myProjects';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Main() {

  const [currentActive, setCurrentActive] = useState("all");

  const filteredProjects =
    currentActive === "all"
      ? myProjects
      : myProjects.filter((item) =>
          item.category.includes(currentActive)
        );

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      easing: "ease-out-cubic"
    });
  }, []);

  return (
    <section className="projects-section">

      {/* TITLE */}
      <h1 
        className="projects-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        My Projects
      </h1>

      {/* TABS */}
      <div className="tabs">
        {["all", "css", "js", "react", "next"].map((tab) => (
          <button
            key={tab}
            onClick={() => setCurrentActive(tab)}
            className={currentActive === tab ? "active" : ""}
          >
            {tab === "all" && "All"}
            {tab === "css" && "HTML & CSS"}
            {tab === "js" && "JavaScript"}
            {tab === "react" && "React"}
            {tab === "next" && "Next.js"}
          </button>
        ))}
      </div>

      {/* CARDS */}
      <div className="projects-grid">
        <AnimatePresence>
          {filteredProjects.map((item, index) => (
            <motion.div
              key={item.imgPath}
              layout
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={`${index * 120}`}
              className="project-card"
            >

              {/* IMAGE */}
              <div className="img-wrapper">
                <img src={item.imgPath} alt={item.projectTitle} />
              </div>

              {/* CONTENT */}
              <div className="card-content">

                <h3>{item.projectTitle}</h3>
                <p>{item.description}</p>

                <div className="card-actions">

                  <a href={item.projectLink} target="_blank" rel="noreferrer">
                    🚀 Live
                  </a>

                  <a href={item.githubLink} target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>

                </div>

              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}