import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./skills.css";

import { 
  FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt, 
  FaFigma, FaNodeJs 
} from "react-icons/fa";

import { 
  SiTailwindcss, SiRedux, SiNextdotjs, SiMui, 
  SiSass, SiReactquery, SiReduxsaga, SiMongodb 
} from "react-icons/si";

const Skills = () => {

  const skills = [
    { name: "React.js", icon: <FaReact /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Redux", icon: <SiRedux /> },
    { name: "Redux Toolkit", icon: <SiReduxsaga /> },
    { name: "React Query", icon: <SiReactquery /> },
    { name: "Context API", icon: <FaReact /> },

    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "MongoDB", icon: <SiMongodb /> },

    { name: "DOM", icon: <FaHtml5 /> },
    { name: "BOM", icon: <FaCss3Alt /> },
    { name: "TailwindCSS", icon: <SiTailwindcss /> },
    { name: "SASS", icon: <SiSass /> },
    { name: "MUI", icon: <SiMui /> },
    { name: "Bootstrap", icon: <FaBootstrap /> },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "Figma", icon: <FaFigma /> },
  ];

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      easing: "ease-out-cubic"
    });
  }, []);

  return (
    <section className="skills-page">

      {/* TITLE */}
      <h1 
        className="skills-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        My Skills
      </h1>

      {/* GRID */}
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-item"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={`${index * 100}`}
          >
            <div className="skill-icon">{skill.icon}</div>
            <p className="skill-name">{skill.name}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;