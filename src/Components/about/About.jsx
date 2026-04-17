import React from "react";
import "./about.css";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        {/* TEXT */}
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2>About Me</h2>

          <p>
            Front-end developer with solid experience in React, Next.js, TypeScript, and Tailwind CSS. 
            I focus on building clean, fast, and responsive web interfaces that deliver excellent user experiences.
          </p>

          <p>
            I am a graduate of the <span>ITI MERN Stack program</span>, where I gained strong hands-on experience 
            in full-stack development using MongoDB, Express.js, React, and Node.js.
          </p>

          <p>
            I have collaborated with teams to build scalable, user-friendly applications and I’m always eager 
            to learn new technologies and take on new challenges.
          </p>
        </motion.div>

        {/* CARD */}
        <motion.div 
          className="about-side"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div 
            className="about-card"
            whileHover={{ scale: 1.05 }}
          >
            <h3>🎓 ITI Graduate</h3>
            <p>MERN Stack Track</p>
          </motion.div>
        </motion.div>

      </div>

    </section>
  );
}