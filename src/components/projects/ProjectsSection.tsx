"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { projects } from "@/src/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-container">
        <motion.div
          className="projects-heading-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="projects-eyebrow">Selected work</p>
            <h2 className="projects-title" id="projects-title">
              Things I&apos;ve Built
            </h2>
            <p className="projects-subtitle">Projects where business, data and technology meet.</p>
          </div>
          <Sparkles className="projects-heading-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
