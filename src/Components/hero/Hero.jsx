import React from "react";
import "./hero.css";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* TEXT */}
        <motion.div
          className="text-section"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="title">
            I'm <span>Ziad Khaled</span> <br />
            Front-End Developer
          </h1>

          <p className="sub-title">
            I build modern, responsive, and high-performance web applications
            with a focus on great user experience.
          </p>

          {/* BUTTONS */}
          <div className="buttons">
            <a
              href="/Ziad_Khaled_Frontend-CV.pdf"
              download
              className="btn primary"
            >
              Download CV
            </a>

            <a href="#projects" className="btn secondary">
              Projects
            </a>
          </div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          className="image-section"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src="./zaid.JPG" alt="ziad" />
        </motion.div>
      </div>
    </section>
  );
}
