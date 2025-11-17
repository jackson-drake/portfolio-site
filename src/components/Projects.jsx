import React from "react";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Sageview Counseling",
      description: "A modern, sleek website for a counseling service with responsive design and easy navigation.",
      tech: "React, Tailwind CSS, Netlify",
      link: "https://sageviewcounseling.netlify.app"
    },
    {
      title: "Wasatch Detailing",
      description: "A clean, professional site showcasing detailing services with online booking and gallery.",
      tech: "React, Tailwind CSS, Netlify",
      link: "https://wasatchdetailing.netlify.app"
    }
  ];

  return (
    <section id="projects">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 neon-text neon-glow">
        Projects
      </h2>
      <div className="projects-grid">
        {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
      </div>
    </section>
  );
}
