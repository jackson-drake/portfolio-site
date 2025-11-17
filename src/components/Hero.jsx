import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-container w-full px-0 md:px-0">
      <motion.h1
        className="hero-title hero-name w-full text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        Jackson Drake
      </motion.h1>

      <motion.p
        className="hero-subtitle px-6 md:px-12 max-w-4xl"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      >
        Full-Stack Web Developer • UI/UX Enthusiast • Modern Web Experiences
      </motion.p>

      <motion.a
        href="#projects"
        className="btn-primary mt-6 ml-6 md:ml-12"
        whileHover={{ scale: 1.05 }}
      >
        View Projects
      </motion.a>
    </section>
  );
}
