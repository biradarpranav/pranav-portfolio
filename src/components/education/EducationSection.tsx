"use client";

import { motion } from "framer-motion";
import { BookOpen, CalendarDays, MapPin } from "lucide-react";
import { education, type Education } from "@/src/data/education";

function EducationCard({ item, index }: { readonly item: Education; readonly index: number }) {
  const isPrimary = index < 2;

  return (
    <motion.article
      className={`education-card ${isPrimary ? "education-card-primary" : "education-card-secondary"}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="education-card-topline">
        <span className="education-card-index">0{index + 1}</span>
        {item.expected && <span className="education-status">Expected</span>}
      </div>
      <h3>{item.qualification}</h3>
      <p className="education-focus">{item.academicFocus}</p>
      <p className="education-institution">{item.institution}</p>
      <div className="education-meta">
        <span>
          <CalendarDays size={14} strokeWidth={1.9} aria-hidden="true" />
          {item.startDate ? `${item.startDate} – ${item.endDate}` : item.endDate}
        </span>
        <span>
          <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
          {item.location}
        </span>
      </div>
    </motion.article>
  );
}

export function EducationSection() {
  return (
    <section className="education-section" id="education" aria-labelledby="education-title">
      <div className="education-container">
        <motion.div
          className="education-heading-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="education-eyebrow">Academic foundation</p>
            <h2 className="education-title" id="education-title">
              Education
            </h2>
          </div>
          <BookOpen className="education-heading-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
        </motion.div>

        <motion.div
          className="education-bridge"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="education-bridge-item education-bridge-computer-science">Computer Science</span>
          <span className="education-bridge-symbol" aria-hidden="true">+</span>
          <span className="education-bridge-item education-bridge-business-analytics">Business Analytics</span>
          <span className="education-bridge-caption">A technical foundation meeting business-focused study</span>
        </motion.div>

        <div className="education-timeline">
          <div className="education-timeline-line" aria-hidden="true" />
          {education.map((item, index) => (
            <div className="education-timeline-item" key={`${item.institution}-${item.qualification}`}>
              <span className="education-timeline-dot" aria-hidden="true" />
              <EducationCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
