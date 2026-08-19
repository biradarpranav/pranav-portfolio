"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, ExternalLink } from "lucide-react";
import type { Project } from "@/src/data/projects";

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
}

const visualBars = ["42%", "68%", "53%", "82%", "62%", "91%"];

export function ProjectCard({ project, index }: ProjectCardProps) {
  const links = [
    { label: "GitHub", href: project.externalUrl },
    { label: "Live demo", href: project.liveDemoUrl },
    { label: "Case study", href: project.caseStudyUrl },
  ].filter((link): link is { label: string; href: string } => link.href !== null);

  return (
    <motion.article
      className={`project-card ${project.featured ? "project-card-featured" : ""}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
    >
      <div className={`project-visual project-visual-${index + 1}`} aria-label={`${project.title} visual placeholder`}>
        <motion.div className="project-visual-window" whileHover={{ y: -5, rotate: -1 }} transition={{ duration: 0.35 }}>
          <div className="project-visual-topbar" aria-hidden="true">
            <span />
            <span />
            <span />
            <small>{project.visualLabel}</small>
          </div>
          <div className="project-visual-content">
            <div className="project-visual-kpi">
              <span>ANALYTICS VIEW</span>
              <strong>{project.featured ? "01" : `0${index + 1}`}</strong>
            </div>
            <div className="project-visual-chart" aria-hidden="true">
              {visualBars.map((height, barIndex) => (
                <span key={`${project.title}-${barIndex}`} style={{ height: index === 2 ? `${Math.max(28, 96 - barIndex * 10)}%` : height }} />
              ))}
            </div>
          </div>
        </motion.div>
        <span className="project-visual-caption">Original visual placeholder</span>
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span>{project.category}</span>
          <BarChart3 size={17} strokeWidth={1.8} aria-hidden="true" />
        </div>

        <h3>{project.title}</h3>
        <p className="project-card-description">{project.description}</p>

        <div className="project-card-section">
          <h4>Key outcome</h4>
          <p>{project.keyOutcome}</p>
        </div>

        <div className="project-technologies" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {project.metrics.length > 0 && (
          <div className="project-metric-row">
            {project.metrics.slice(0, project.featured ? 3 : 2).map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <div className="project-links">
            {links.map(({ label, href }) => (
              <a href={href} key={label} target="_blank" rel="noreferrer">
                {label}
                <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        <span className="project-card-arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.9} />
        </span>
      </div>
    </motion.article>
  );
}
