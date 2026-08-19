"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, MapPin } from "lucide-react";
import { experience, type Experience, type ExperienceType } from "@/src/data/experience";

const experienceTypes: readonly {
  readonly type: ExperienceType;
  readonly label: string;
  readonly note: string;
}[] = [
  {
    type: "internship",
    label: "Internship",
    note: "Practical professional experience",
  },
  {
    type: "academic-project",
    label: "Academic / project",
    note: "Shown separately from employment history",
  },
  {
    type: "professional",
    label: "Other professional",
    note: "No full-time experience listed",
  },
];

function ExperienceCard({ item, index }: { readonly item: Experience; readonly index: number }) {
  return (
    <motion.article
      className="experience-card"
      initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="experience-card-topline">
        <span className="experience-type-badge">{item.type}</span>
        <span className="experience-card-number">0{index + 1}</span>
      </div>

      <div className="experience-card-heading">
        <div>
          <h3>{item.role}</h3>
          <p className="experience-company">{item.company}</p>
        </div>
        <ArrowUpRight className="experience-card-arrow" size={20} strokeWidth={1.8} aria-hidden="true" />
      </div>

      <div className="experience-meta">
        <span>
          <CalendarDays size={14} strokeWidth={1.9} aria-hidden="true" />
          {item.startDate} – {item.endDate}
        </span>
        <span>
          <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
          {item.location}
        </span>
      </div>

      <div className="experience-card-columns">
        <div>
          <h4>Key responsibilities</h4>
          <ul className="experience-list">
            {item.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        </div>

        <div className="experience-results">
          <h4>Work highlights</h4>
          <ul className="experience-list experience-results-list">
            {item.results.map((result) => (
              <li key={result}>
                <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                {result}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="experience-tools" aria-label={`${item.role} tools`}>
        {item.tools.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="experience-container">
        <motion.div
          className="experience-heading-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="experience-eyebrow">The path so far</p>
            <h2 className="experience-title" id="experience-title">
              Experience
            </h2>
          </div>
          <BriefcaseBusiness className="experience-heading-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
        </motion.div>

        <motion.div
          className="experience-type-strip"
          aria-label="Experience categories"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          {experienceTypes.map(({ type, label, note }) => (
            <div className={`experience-type-item experience-type-${type}`} key={type}>
              <span className="experience-type-dot" aria-hidden="true" />
              <span>
                <strong>{label}</strong>
                <small>{note}</small>
              </span>
            </div>
          ))}
        </motion.div>

        <div className="experience-timeline">
          <div className="experience-timeline-line" aria-hidden="true" />
          {experience.map((item, index) => (
            <div className="experience-timeline-item" key={`${item.company}-${item.role}`}>
              <motion.span
                className="experience-timeline-node"
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              />
              <ExperienceCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
