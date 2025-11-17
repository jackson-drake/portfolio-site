import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ title, description, tech, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      className="glass p-6 md:p-8 rounded-xl block transition-shadow hover:shadow-xl shadow-black/20 project-card"
    >
      <h3 className="text-xl md:text-2xl font-bold mb-4 neon-text neon-glow">
        {title}
      </h3>
      <div className="description-text p-2 md:p-4">
        <p className="mb-2">{description}</p>
        <p className="text-sm">{tech}</p>
      </div>
    </motion.a>
  );
}
